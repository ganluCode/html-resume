import { readFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

function readJson(filePath) {
  try {
    return JSON.parse(readFileSync(filePath, 'utf8'));
  } catch (err) {
    console.error(`无法读取文件 ${filePath}: ${err.message}`);
    process.exit(2);
  }
}

const metaSchema = readJson(resolve(root, 'schema/meta.schema.json'));
const workingSchema = readJson(resolve(root, 'resume/schema.json'));
const resumeData = readJson(resolve(root, 'resume/resume.json'));

const CATALOG_SCHEMAS = {
  header: readJson(resolve(root, 'schema/catalog/header.schema.json')),
  richtext: readJson(resolve(root, 'schema/catalog/richtext.schema.json')),
  timeline: readJson(resolve(root, 'schema/catalog/timeline.schema.json')),
  tags: readJson(resolve(root, 'schema/catalog/tags.schema.json')),
  'rated-list': readJson(resolve(root, 'schema/catalog/rated-list.schema.json')),
  'bullet-list': readJson(resolve(root, 'schema/catalog/bullet-list.schema.json')),
  'key-value': readJson(resolve(root, 'schema/catalog/key-value.schema.json')),
};

function createAjv() {
  const ajv = new Ajv2020({ allErrors: true });
  addFormats(ajv);
  return ajv;
}

function toMessage(error) {
  const { keyword, params } = error;
  switch (keyword) {
    case 'required':
      return `缺少必填字段 "${params.missingProperty}"`;
    case 'type': {
      const typeMap = { string: '字符串', number: '数字', integer: '整数', boolean: '布尔值', array: '数组', object: '对象', null: 'null' };
      const expected = Array.isArray(params.type)
        ? params.type.map((t) => typeMap[t] ?? t).join(' 或 ')
        : (typeMap[params.type] ?? params.type);
      return `类型错误：应为${expected}`;
    }
    case 'enum':
      return `值必须是以下之一：${params.allowedValues.join('、')}`;
    case 'minItems':
      return `数组至少需要 ${params.limit} 个元素`;
    case 'additionalProperties':
      return `不允许的额外字段 "${params.additionalProperty}"`;
    case 'minimum':
      return `数值不能小于 ${params.limit}`;
    case 'maximum':
      return `数值不能大于 ${params.limit}`;
    case 'minLength':
      return `字符串长度至少为 ${params.limit}`;
    case 'maxLength':
      return `字符串长度最多为 ${params.limit}`;
    case 'format':
      return `格式错误：应为合法的 ${params.format}`;
    default:
      return error.message ?? '校验失败';
  }
}

const errors = [];

// 第一级：用 meta.schema 校验 resume/schema.json
const ajv1 = createAjv();
const validateMeta = ajv1.compile(metaSchema);
if (!validateMeta(workingSchema)) {
  for (const err of validateMeta.errors ?? []) {
    errors.push({
      file: 'resume/schema.json',
      path: err.instancePath || '/',
      message: toMessage(err),
    });
  }
}

// 第二级：用 resume/schema.json 的每个 section 校验 resume/resume.json 对应字段
if (errors.length === 0) {
  const ajv2 = createAjv();
  const sections = workingSchema.sections ?? [];

  for (const section of sections) {
    const catalogSchema = CATALOG_SCHEMAS[section.type];
    if (!catalogSchema) continue;

    const sectionData = resumeData[section.id];
    const validateSection = ajv2.compile(catalogSchema);
    if (!validateSection(sectionData)) {
      for (const err of validateSection.errors ?? []) {
        errors.push({
          file: 'resume/resume.json',
          path: err.instancePath || `/${section.id}`,
          message: toMessage(err),
        });
      }
    }
  }
}

// ai-builder 模板数据校验（可选文件，不存在时跳过）
const aiBuilderDataPath = resolve(root, 'resume/ai-builder.json');
const aiBuilderSchemaPath = resolve(root, 'schema/templates/ai-builder.schema.json');

if (existsSync(aiBuilderDataPath)) {
  const aiBuilderSchema = readJson(aiBuilderSchemaPath);
  const aiBuilderData = readJson(aiBuilderDataPath);

  const ajv3 = createAjv();
  const validateAiBuilder = ajv3.compile(aiBuilderSchema);
  if (!validateAiBuilder(aiBuilderData)) {
    for (const err of validateAiBuilder.errors ?? []) {
      errors.push({
        file: 'resume/ai-builder.json',
        path: err.instancePath || '/',
        message: toMessage(err),
      });
    }
  }
}

if (errors.length === 0) {
  console.log('✓ 校验通过：schema.json、resume.json 和 ai-builder.json 均合法。');
  process.exit(0);
} else {
  for (const err of errors) {
    console.error(`${err.file} > ${err.path}: ${err.message}`);
  }
  process.exit(1);
}
