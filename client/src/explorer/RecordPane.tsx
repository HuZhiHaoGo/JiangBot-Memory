import { useState } from 'react';
import type { UiRecord } from '../../../src/contract.js';
import { tr } from '../i18n.js';
import { fmtTime, tagClass, typeLabel } from '../format.js';
import { NButton } from '../ui/primitives.js';

function maturity(m: UiRecord) {
  if (!m.maturity) return '—';
  return m.maturity === 'high' ? tr("高") : m.maturity === 'mid' ? tr("中") : tr("低");
}

function weight(m: UiRecord) {
  return m.agingWeight == null ? '—' : Math.round(m.agingWeight * 100) + '%';
}

function scope(m: UiRecord) {
  return m.scope === 'workspace' ? tr("工作区") : tr("用户默认");
}

function status(m: UiRecord) {
  if (!m.retired) return tr("活跃");
  const labels: Record<string, string> = {
    manual: tr("人工退场"), superseded: tr("被取代"), conflict: tr("裁决退场"), obsolete: tr("声明过时"),
  };
  return labels[m.retiredReason || ''] || tr("已退场");
}

interface RecordPaneProps {
  items: UiRecord[];
  activeId: string | null;
  selected: Set<string>;
  table: boolean;
  disabled: boolean;
  hiPriv: boolean;
  empty: boolean;
  onPick(id: string): void;
  onToggle(id: string): void;
  onChange(m: UiRecord): void;
  wing(m: UiRecord): string;
}

/** 两种视图共用已加载记录和选择集，按服务端顺序显示。 */
export function RecordPane(props: RecordPaneProps) {
  const { items, table, activeId, selected, onPick, onToggle, wing } = props;
  if (!items.length) return props.empty ? <p>{tr("没有符合条件的记忆。")}</p> : null;
  const rows = items.map(m => {
    const title = m.name || typeLabel(m.type) + ' · ' + m.id.slice(-8);
    const check = <input type="checkbox" aria-label={tr("选择") + ' ' + title}
      checked={selected.has(m.id)} onChange={() => onToggle(m.id)} />;
    const action = <NButton disabled={props.disabled} onClick={() => props.onChange(m)}
      title={!props.hiPriv ? tr("退场和恢复需要先开启高权限模式。") : undefined}>
      {m.retired ? tr("恢复") : tr("退场")}
    </NButton>;
    const badge = <span className={tagClass(m.type)}>{typeLabel(m.type)}</span>;
    const state = <span style={{ color: m.retired ? 'var(--dsh-mem-text-2)' : 'var(--dsh-mem-accent-text)' }}>{status(m)}</span>;
    const current = activeId === m.id;
    if (table) return (
      <tr key={m.id} aria-selected={current}>
        <td>{check}</td>
        <td><button type="button" className="dsh-mem-read" onClick={() => onPick(m.id)}>
          <strong>{title}</strong><span className="dsh-mem-preview">{m.content}</span>
        </button></td>
        <td>{badge}</td><td>{wing(m) || '—'}</td><td>{m.priority}</td>
        <td>{maturity(m)}</td><td>{weight(m)}</td><td>{state}</td><td>{action}</td>
      </tr>
    );
    return (
      <article key={m.id} className="dsh-mem-row" data-current={current}>
        {check}
        <button type="button" className="dsh-mem-read" onClick={() => onPick(m.id)} aria-expanded={current}>
          <span className="dsh-mem-fields"><strong>{title}</strong>{badge}
            {m.hall && <span>{wing(m)}</span>}<span>{scope(m)}</span>{state}
          </span>
          <span className="dsh-mem-preview">{m.content}</span>
          <span className="dsh-mem-fields">
            <span>{tr("优先级")} {m.priority}</span>
            {m.maturity && <span>{tr("成熟度")} {maturity(m)}</span>}
            {m.agingWeight != null && <span>{tr("老化权重")} {weight(m)}</span>}
            {m.usage && <span>{tr("召回使用")} {m.usage.used}/{m.usage.attempts}</span>}
            <span>{fmtTime(m.updatedAt)}</span>
          </span>
        </button>
        {action}
      </article>
    );
  });
  if (!table) return <>{rows}</>;
  return (
    <table className="dsh-mem-grid">
      <thead><tr>
        <th aria-label={tr("选择")} /><th>{tr("记忆名称")}</th><th>{tr("类型")}</th><th>Wing</th>
        <th>{tr("优先级")}</th><th>{tr("成熟度")}</th><th>{tr("老化权重")}</th>
        <th>{tr("状态")}</th><th>{tr("操作")}</th>
      </tr></thead>
      <tbody>{rows}</tbody>
    </table>
  );
}

export function RecordDetail({ item: m, wing }: { item: UiRecord; wing?: string }) {
  const [copyStatus, setCopyStatus] = useState('');
  async function copyText() {
    try {
      await navigator.clipboard.writeText(m.content);
      setCopyStatus(tr("已复制"));
    } catch {
      setCopyStatus(tr("操作失败"));
    }
  }
  const field = (label: string, value?: string | number | null) => (
    <><dt>{label}</dt><dd>{value === '' || value == null ? '—' : value}</dd></>
  );
  return (
    <section className="dsh-mem-record">
      <div className="dsh-mem-fields">
        <strong style={{ flex: 1 }}>{m.name || tr("未命名")}</strong>
        <NButton onClick={copyText}>{tr("复制")}</NButton>
        {copyStatus && <span role="status">{copyStatus}</span>}
      </div>
      <p style={{ whiteSpace: 'pre-wrap' }}>{m.content}</p>
      <dl>
        {field(tr("状态"), status(m))}
        {field(tr("类型"), typeLabel(m.type))}
        {field("Wing", wing || m.hall)}
        {field(tr("情境"), m.scene)}
        {field(tr("关键词"), m.keywords?.join(' · '))}
        {field(tr("作用范围"), scope(m))}
        {m.workspaceId && field(tr("工作区"), m.workspaceId)}
        {m.usageScenario?.length ? field(tr("使用场景"), m.usageScenario.join(' · ')) : null}
      </dl>
      <dl>
        {field(tr("优先级"), m.priority)}
        {field(tr("成熟度"), maturity(m))}
        {field(tr("老化权重"), weight(m))}
        {m.score != null && field(tr("相关度"), m.score.toFixed(2))}
        {m.usage && <>
          {field(tr("召回使用"), m.usage.used + ' / ' + m.usage.attempts)}
          {m.usage.lastUsedAt != null && field(tr("最近使用"), fmtTime(new Date(m.usage.lastUsedAt).toISOString()))}
          {m.usage.lastAttemptAt != null && field(tr("最近尝试"), fmtTime(new Date(m.usage.lastAttemptAt).toISOString()))}
        </>}
      </dl>
      <dl>
        {field("ID", m.id)}
        {field(tr("版本"), m.version)}
        {field(tr("创建时间"), fmtTime(m.createdAt))}
        {field(tr("更新时间"), fmtTime(m.updatedAt))}
        {field(tr("活跃时间"), m.timestamps?.map(fmtTime).join(' → '))}
        {field(tr("来源锚点"), m.sourceAnchors?.join(', '))}
      </dl>
    </section>
  );
}
