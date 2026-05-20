/**
 * react-pdf 图标组件 —— 路径数据取自开源图标集。
 *
 * 说明：react-icons / lucide-react 等 DOM 图标库无法用于 @react-pdf/renderer
 * （它们渲染浏览器 SVG，而非 react-pdf 的 <Svg> 原语）。此处把开源图标的 SVG
 * 路径数据移植为 react-pdf 组件。
 *
 * 来源：
 *  - 品牌图标 GitHub / X：Simple Icons（CC0，https://simpleicons.org）
 *  - 通用图标 globe / mail / phone / map-pin：Lucide（MIT，https://lucide.dev）
 *
 * 新增图标：从对应图标集复制 <path> 的 d 属性，按下方模式补一个组件 + 在
 * ContactIcon 的 switch 中登记即可。
 */
import { Svg, Path, Circle, Rect, Polyline, Ellipse, Line } from '@react-pdf/renderer';

export interface IconProps {
  size?: number;
  color?: string;
}

const DEFAULT_SIZE = 11;
const DEFAULT_COLOR = '#111827';

// Lucide 描边图标的统一描边属性
function stroke(color: string) {
  return {
    stroke: color,
    strokeWidth: 2,
    fill: 'none',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
}

// ---- 品牌图标（Simple Icons，填充式）-------------------------------------

export function GitHubIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        fill={color}
        d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
      />
    </Svg>
  );
}

export function XIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        fill={color}
        d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"
      />
    </Svg>
  );
}

// ---- 通用图标（Lucide，描边式）-------------------------------------------

export function GlobeIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx={12} cy={12} r={10} {...s} />
      <Path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" {...s} />
      <Path d="M2 12h20" {...s} />
    </Svg>
  );
}

export function MailIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" {...s} />
      <Rect x={2} y={4} width={20} height={16} rx={2} {...s} />
    </Svg>
  );
}

export function PhoneIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"
        {...s}
      />
    </Svg>
  );
}

export function MapPinIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" {...s} />
      <Circle cx={12} cy={10} r={3} {...s} />
    </Svg>
  );
}

// ---- 按 contact.type 分发 -------------------------------------------------

export function ContactIcon({
  type,
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
}: IconProps & { type: string }) {
  switch (type) {
    case 'github':
      return <GitHubIcon size={size} color={color} />;
    case 'x':
    case 'twitter':
      return <XIcon size={size} color={color} />;
    case 'blog':
    case 'website':
    case 'site':
      return <GlobeIcon size={size} color={color} />;
    case 'email':
    case 'mail':
      return <MailIcon size={size} color={color} />;
    case 'phone':
    case 'tel':
      return <PhoneIcon size={size} color={color} />;
    case 'location':
    case 'address':
      return <MapPinIcon size={size} color={color} />;
    default:
      return <GlobeIcon size={size} color={color} />;
  }
}

// ---- 流程图图标（Lucide，描边式）-----------------------------------------

export function ChatIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" {...s} />
    </Svg>
  );
}

export function FileIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" {...s} />
      <Path d="M14 2v5a1 1 0 0 0 1 1h5" {...s} />
      <Path d="M10 9H8" {...s} />
      <Path d="M16 13H8" {...s} />
      <Path d="M16 17H8" {...s} />
    </Svg>
  );
}

export function GridIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Rect width={7} height={7} x={3} y={3} rx={1} {...s} />
      <Rect width={7} height={7} x={14} y={3} rx={1} {...s} />
      <Rect width={7} height={7} x={14} y={14} rx={1} {...s} />
      <Rect width={7} height={7} x={3} y={14} rx={1} {...s} />
    </Svg>
  );
}

export function ListIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M13 5h8" {...s} />
      <Path d="M13 12h8" {...s} />
      <Path d="M13 19h8" {...s} />
      <Path d="m3 17 2 2 4-4" {...s} />
      <Path d="m3 7 2 2 4-4" {...s} />
    </Svg>
  );
}

export function DagIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Rect width={8} height={8} x={3} y={3} rx={2} {...s} />
      <Path d="M7 11v4a2 2 0 0 0 2 2h4" {...s} />
      <Rect width={8} height={8} x={13} y={13} rx={2} {...s} />
    </Svg>
  );
}

export function ReviewIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="m16 11 2 2 4-4" {...s} />
      <Path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" {...s} />
      <Circle cx={9} cy={7} r={4} {...s} />
    </Svg>
  );
}

// 按流程步骤的 icon 字段分发
export function WorkflowStepIcon({
  type,
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
}: IconProps & { type: string }) {
  switch (type) {
    case 'chat':
      return <ChatIcon size={size} color={color} />;
    case 'file':
      return <FileIcon size={size} color={color} />;
    case 'grid':
      return <GridIcon size={size} color={color} />;
    case 'list':
      return <ListIcon size={size} color={color} />;
    case 'workflow':
    case 'dag':
      return <DagIcon size={size} color={color} />;
    case 'review':
    case 'user-check':
      return <ReviewIcon size={size} color={color} />;
    default:
      return <GridIcon size={size} color={color} />;
  }
}

// ---- 指标图标（Lucide，描边式）-------------------------------------------

export function RocketIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" {...s} />
      <Path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" {...s} />
      <Path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" {...s} />
      <Path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" {...s} />
    </Svg>
  );
}

export function BotIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M12 8V4H8" {...s} />
      <Rect width={16} height={12} x={4} y={8} rx={2} {...s} />
      <Path d="M2 14h2" {...s} />
      <Path d="M20 14h2" {...s} />
      <Path d="M15 13v2" {...s} />
      <Path d="M9 13v2" {...s} />
    </Svg>
  );
}

export function PackageIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" {...s} />
      <Path d="M12 22V12" {...s} />
      <Polyline points="3.29 7 12 12 20.71 7" {...s} />
      <Path d="m7.5 4.27 9 5.15" {...s} />
    </Svg>
  );
}

export function CheckCircleIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx={12} cy={12} r={10} {...s} />
      <Path d="m9 12 2 2 4-4" {...s} />
    </Svg>
  );
}

// 实心徽章：蓝色填充圆 + 白色对勾
export function CheckBadgeIcon({ size = DEFAULT_SIZE, color = '#2563eb' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx={12} cy={12} r={11} fill={color} />
      <Path
        d="m7.5 12.5 3 3 6-6"
        stroke="#ffffff"
        strokeWidth={2.6}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function MoonIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" {...s} />
    </Svg>
  );
}

// 按指标的 icon 字段分发
export function MetricIcon({
  type,
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
}: IconProps & { type: string }) {
  switch (type) {
    case 'rocket':
      return <RocketIcon size={size} color={color} />;
    case 'bot':
    case 'robot':
      return <BotIcon size={size} color={color} />;
    case 'package':
    case 'cube':
      return <PackageIcon size={size} color={color} />;
    case 'check':
    case 'check-circle':
      return <CheckCircleIcon size={size} color={color} />;
    case 'list':
    case 'list-checks':
      return <ListIcon size={size} color={color} />;
    case 'git-merge':
    case 'merge':
      return <GitMergeIcon size={size} color={color} />;
    case 'moon':
    case 'night':
      return <MoonIcon size={size} color={color} />;
    default:
      return <CheckCircleIcon size={size} color={color} />;
  }
}

// ---- 精选项目图标（Lucide，描边式）---------------------------------------

export function TerminalIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M12 19h8" {...s} />
      <Path d="m4 17 6-6-6-6" {...s} />
    </Svg>
  );
}

export function DatabaseIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Ellipse cx={12} cy={5} rx={9} ry={3} {...s} />
      <Path d="M3 5V19A9 3 0 0 0 21 19V5" {...s} />
      <Path d="M3 12A9 3 0 0 0 21 12" {...s} />
    </Svg>
  );
}

// 按精选项目的 icon 字段分发
export function ExperimentIcon({
  type,
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
}: IconProps & { type: string }) {
  switch (type) {
    case 'chat':
      return <ChatIcon size={size} color={color} />;
    case 'terminal':
      return <TerminalIcon size={size} color={color} />;
    case 'globe':
    case 'website':
      return <GlobeIcon size={size} color={color} />;
    case 'database':
      return <DatabaseIcon size={size} color={color} />;
    default:
      return <GridIcon size={size} color={color} />;
  }
}

// ---- 职业路径图标（Lucide，描边式）---------------------------------------

export function CloudIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" {...s} />
    </Svg>
  );
}

export function CodeIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="m16 18 6-6-6-6" {...s} />
      <Path d="m8 6-6 6 6 6" {...s} />
    </Svg>
  );
}

export function ServerIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Rect width={20} height={8} x={2} y={2} rx={2} ry={2} {...s} />
      <Rect width={20} height={8} x={2} y={14} rx={2} ry={2} {...s} />
      <Line x1={6} x2={6.01} y1={6} y2={6} {...s} />
      <Line x1={6} x2={6.01} y1={18} y2={18} {...s} />
    </Svg>
  );
}

// 按职业阶段的 icon 字段分发
export function CareerIcon({
  type,
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
}: IconProps & { type: string }) {
  switch (type) {
    case 'cloud':
      return <CloudIcon size={size} color={color} />;
    case 'code':
      return <CodeIcon size={size} color={color} />;
    case 'server':
      return <ServerIcon size={size} color={color} />;
    case 'rocket':
      return <RocketIcon size={size} color={color} />;
    case 'bot':
    case 'robot':
      return <BotIcon size={size} color={color} />;
    default:
      return <CloudIcon size={size} color={color} />;
  }
}

// ---- 能力矩阵图标（Lucide，描边式）---------------------------------------

export function NetworkIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Rect x={16} y={16} width={6} height={6} rx={1} {...s} />
      <Rect x={2} y={16} width={6} height={6} rx={1} {...s} />
      <Rect x={9} y={2} width={6} height={6} rx={1} {...s} />
      <Path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" {...s} />
      <Path d="M12 12V8" {...s} />
    </Svg>
  );
}

export function BrainIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M12 18V5" {...s} />
      <Path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" {...s} />
      <Path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5" {...s} />
      <Path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" {...s} />
      <Path d="M18 18a4 4 0 0 0 2-7.464" {...s} />
      <Path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517" {...s} />
      <Path d="M6 18a4 4 0 0 1-2-7.464" {...s} />
      <Path d="M6.003 5.125a4 4 0 0 0-2.526 5.77" {...s} />
    </Svg>
  );
}

export function InfinityIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8" {...s} />
    </Svg>
  );
}

// 按能力矩阵分组的 icon 字段分发
export function StrengthIcon({
  type,
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
}: IconProps & { type: string }) {
  switch (type) {
    case 'network':
      return <NetworkIcon size={size} color={color} />;
    case 'brain':
      return <BrainIcon size={size} color={color} />;
    case 'code':
      return <CodeIcon size={size} color={color} />;
    case 'infinity':
      return <InfinityIcon size={size} color={color} />;
    case 'database':
      return <DatabaseIcon size={size} color={color} />;
    default:
      return <NetworkIcon size={size} color={color} />;
  }
}

// ---- 系统影响力 / 工程方法论图标（Lucide，描边式）-------------------------

export function TrendingDownIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M16 17h6v-6" {...s} />
      <Path d="m22 17-8.5-8.5-5 5L2 7" {...s} />
    </Svg>
  );
}

export function TrendingUpIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M16 7h6v6" {...s} />
      <Path d="m22 7-8.5 8.5-5-5L2 17" {...s} />
    </Svg>
  );
}

export function GitMergeIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx={18} cy={18} r={3} {...s} />
      <Circle cx={6} cy={6} r={3} {...s} />
      <Path d="M6 21V9a9 9 0 0 0 9 9" {...s} />
    </Svg>
  );
}

export function UsersIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" {...s} />
      <Path d="M16 3.128a4 4 0 0 1 0 7.744" {...s} />
      <Path d="M22 21v-2a4 4 0 0 0-3-3.87" {...s} />
      <Circle cx={9} cy={7} r={4} {...s} />
    </Svg>
  );
}

export function TargetIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx={12} cy={12} r={10} {...s} />
      <Circle cx={12} cy={12} r={6} {...s} />
      <Circle cx={12} cy={12} r={2} {...s} />
    </Svg>
  );
}

export function PuzzleIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" {...s} />
    </Svg>
  );
}

// 按系统影响力的 icon 字段分发
export function ImpactIcon({
  type,
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
}: IconProps & { type: string }) {
  switch (type) {
    case 'rocket':
      return <RocketIcon size={size} color={color} />;
    case 'trending-down':
      return <TrendingDownIcon size={size} color={color} />;
    case 'package':
      return <PackageIcon size={size} color={color} />;
    case 'git-merge':
    case 'merge':
      return <GitMergeIcon size={size} color={color} />;
    case 'users':
      return <UsersIcon size={size} color={color} />;
    default:
      return <RocketIcon size={size} color={color} />;
  }
}

// 按工程方法论的 icon 字段分发
export function MethodIcon({
  type,
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
}: IconProps & { type: string }) {
  switch (type) {
    case 'target':
      return <TargetIcon size={size} color={color} />;
    case 'workflow':
    case 'dag':
      return <DagIcon size={size} color={color} />;
    case 'review':
    case 'user-check':
      return <ReviewIcon size={size} color={color} />;
    case 'trending-up':
    case 'chart':
      return <TrendingUpIcon size={size} color={color} />;
    case 'puzzle':
      return <PuzzleIcon size={size} color={color} />;
    default:
      return <TargetIcon size={size} color={color} />;
  }
}

// ---- Section 标题图标（Lucide，描边式）-----------------------------------

export function ZapIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" {...s} />
    </Svg>
  );
}

export function StarIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" {...s} />
    </Svg>
  );
}

export function LightbulbIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" {...s} />
      <Path d="M9 18h6" {...s} />
      <Path d="M10 22h4" {...s} />
    </Svg>
  );
}

export function CompassIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx={12} cy={12} r={10} {...s} />
      <Path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" {...s} />
    </Svg>
  );
}

export function ActivityIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" {...s} />
    </Svg>
  );
}

export function GraduationCapIcon({ size = DEFAULT_SIZE, color = DEFAULT_COLOR }: IconProps) {
  const s = stroke(color);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" {...s} />
      <Path d="M22 10v6" {...s} />
      <Path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" {...s} />
    </Svg>
  );
}

// 按 section 分发标题图标
export function SectionIcon({
  type,
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
}: IconProps & { type: string }) {
  switch (type) {
    case 'capability':
      return <ZapIcon size={size} color={color} />;
    case 'project':
      return <StarIcon size={size} color={color} />;
    case 'experiments':
      return <LightbulbIcon size={size} color={color} />;
    case 'philosophy':
      return <CompassIcon size={size} color={color} />;
    case 'career':
      return <TrendingUpIcon size={size} color={color} />;
    case 'strengths':
      return <GridIcon size={size} color={color} />;
    case 'impact':
      return <ActivityIcon size={size} color={color} />;
    case 'methodology':
      return <DagIcon size={size} color={color} />;
    case 'education':
      return <GraduationCapIcon size={size} color={color} />;
    default:
      return <ZapIcon size={size} color={color} />;
  }
}
