import Ajv2020 from 'ajv/dist/2020';
import addFormats from 'ajv-formats';
import type { ErrorObject } from 'ajv';
import type { ValidationError } from '../data/types';

import metaSchema from '../../schema/meta.schema.json';
import headerSchema from '../../schema/catalog/header.schema.json';
import richtextSchema from '../../schema/catalog/richtext.schema.json';
import timelineSchema from '../../schema/catalog/timeline.schema.json';
import tagsSchema from '../../schema/catalog/tags.schema.json';
import ratedListSchema from '../../schema/catalog/rated-list.schema.json';
import bulletListSchema from '../../schema/catalog/bullet-list.schema.json';
import keyValueSchema from '../../schema/catalog/key-value.schema.json';

const CATALOG_SCHEMAS: Record<string, object> = {
  header: headerSchema,
  richtext: richtextSchema,
  timeline: timelineSchema,
  tags: tagsSchema,
  'rated-list': ratedListSchema,
  'bullet-list': bulletListSchema,
  'key-value': keyValueSchema,
};

function createAjv(): InstanceType<typeof Ajv2020> {
  const ajv = new Ajv2020({ allErrors: true });
  addFormats(ajv);
  return ajv;
}

function typeNameZh(type: string | string[]): string {
  const map: Record<string, string> = {
    string: '字符串',
    number: '数字',
    integer: '整数',
    boolean: '布尔值',
    array: '数组',
    object: '对象',
    null: 'null',
  };
  if (Array.isArray(type)) return type.map((t) => map[t] ?? t).join(' 或 ');
  return map[type] ?? type;
}

function toChineseMessage(error: ErrorObject): string {
  const { keyword, params } = error;

  switch (keyword) {
    case 'required': {
      const field = (params as { missingProperty: string }).missingProperty;
      return `缺少必填字段 "${field}"`;
    }
    case 'type': {
      const expected = (params as { type: string | string[] }).type;
      return `类型错误：应为${typeNameZh(expected)}`;
    }
    case 'enum': {
      const allowed = (params as { allowedValues: unknown[] }).allowedValues.join('、');
      return `值必须是以下之一：${allowed}`;
    }
    case 'minItems': {
      const limit = (params as { limit: number }).limit;
      return `数组至少需要 ${limit} 个元素`;
    }
    case 'maxItems': {
      const limit = (params as { limit: number }).limit;
      return `数组最多允许 ${limit} 个元素`;
    }
    case 'additionalProperties': {
      const field = (params as { additionalProperty: string }).additionalProperty;
      return `不允许的额外字段 "${field}"`;
    }
    case 'minimum': {
      const limit = (params as { limit: number }).limit;
      return `数值不能小于 ${limit}`;
    }
    case 'maximum': {
      const limit = (params as { limit: number }).limit;
      return `数值不能大于 ${limit}`;
    }
    case 'minLength': {
      const limit = (params as { limit: number }).limit;
      return `字符串长度至少为 ${limit}`;
    }
    case 'maxLength': {
      const limit = (params as { limit: number }).limit;
      return `字符串长度最多为 ${limit}`;
    }
    case 'pattern':
      return `格式不符合要求`;
    case 'format': {
      const fmt = (params as { format: string }).format;
      return `格式错误：应为合法的 ${fmt}`;
    }
    default:
      return error.message ?? '校验失败';
  }
}

export function validateSchema(workingSchema: unknown): ValidationError[] {
  const ajv = createAjv();
  const validate = ajv.compile(metaSchema);
  const valid = validate(workingSchema);
  if (valid) return [];

  return (validate.errors ?? []).map((err) => ({
    file: 'schema.json',
    path: err.instancePath || '/',
    message: toChineseMessage(err),
  }));
}

interface SectionRef {
  id: string;
  type: string;
}

interface WorkingSchema {
  sections: SectionRef[];
}

export function validateData(data: unknown, workingSchema: unknown): ValidationError[] {
  const errors: ValidationError[] = [];
  const schema = workingSchema as WorkingSchema;
  const dataObj = (data ?? {}) as Record<string, unknown>;
  const ajv = createAjv();

  for (const section of schema.sections) {
    const catalogSchema = CATALOG_SCHEMAS[section.type];
    if (!catalogSchema) continue;

    const sectionData = dataObj[section.id];
    const validate = ajv.compile(catalogSchema);
    const valid = validate(sectionData);

    if (!valid) {
      for (const err of validate.errors ?? []) {
        errors.push({
          file: 'resume.json',
          path: err.instancePath || `/${section.id}`,
          message: toChineseMessage(err),
        });
      }
    }
  }

  return errors;
}
