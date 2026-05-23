import { Document } from '@react-pdf/renderer';
import { PageOne } from './PageOne';
import { PageTwo } from './PageTwo';
import rawResumeData from '../../../resume/ai-builder.json';

// react-pdf 不做中文按字换行：整段中文是一个无空格超长词，强制断字还会在行尾
// 加多余的「-」。解决：在每个 CJK 字符后插入 U+200A(发丝空格)——它是空格类
// 换行点，react-pdf 在此换行视为「空格换行」，不会加连字符；发丝空格极细，
// 几乎不可见。转换只在渲染时进行，ai-builder.json 文件本身不变。
const HAIR_SPACE = String.fromCharCode(0x200a);
const CJK_RE = /[　-〿㐀-鿿豈-﫿＀-￯]/g;

function softWrap(s: string): string {
  return s.replace(CJK_RE, (c) => c + HAIR_SPACE);
}

function deepSoftWrap<T>(value: T): T {
  if (typeof value === 'string') return softWrap(value) as unknown as T;
  if (Array.isArray(value)) return value.map(deepSoftWrap) as unknown as T;
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value as object)) {
      out[key] = deepSoftWrap((value as Record<string, unknown>)[key]);
    }
    return out as T;
  }
  return value;
}

const resumeData = deepSoftWrap(rawResumeData);

export default function AiBuilderTemplate() {
  const { labels, profile, capabilities, featuredProject, experiments, philosophy } = resumeData;
  const { careerEvolution, strengths, systemImpact, methodology, education } = resumeData;

  return (
    <Document>
      <PageOne
        profile={profile}
        capabilities={capabilities}
        featuredProject={featuredProject}
        experiments={experiments}
        philosophy={philosophy}
        labels={labels}
      />
      <PageTwo
        careerEvolution={careerEvolution}
        strengths={strengths}
        systemImpact={systemImpact}
        methodology={methodology}
        education={education}
        labels={labels}
      />
    </Document>
  );
}
