/** 注入插件主题表，容器宽度由宿主侧栏和窗口共同决定。 */
export const LIBRARY_CSS = `
.dsh-mem-library {
  container: memory / inline-size;
  position: relative;
  flex: 1;
  min-height: 0;
  color: var(--dsh-mem-text-1);
  font-size: 13px;
}
.dsh-mem-manager, .dsh-mem-inspector {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  overflow: auto;
}
.dsh-mem-manager { flex: 1; padding: 4px 2px; }
.dsh-mem-manager > div:not(.dsh-mem-results) { flex-shrink: 0; }
.dsh-mem-manager .dsh-mem-pop-opt-label { white-space: normal; overflow-wrap: anywhere; }
.dsh-mem-manager input[readonly] { cursor: default; }
.dsh-mem-library input[type=checkbox] { accent-color: var(--dsh-mem-accent-fill); margin: 3px; vertical-align: middle; cursor: pointer; }
.dsh-mem-results { flex: 1; min-height: 140px; overflow: auto; padding: 2px; }
.dsh-mem-switch {
  display: inline-flex;
  border: 1px solid var(--dsh-mem-border);
  padding: 2px;
  border-radius: 8px;
  background: var(--dsh-mem-bg-hover);
}
.dsh-mem-switch button {
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  background: transparent;
  border-radius: 6px;
  padding: 4px 12px;
  border: 0;
  color: var(--dsh-mem-text-2);
}
.dsh-mem-switch button[aria-pressed=true] {
  color: white;
  background: var(--dsh-mem-accent-fill);
}
.dsh-mem-row {
  display: grid;
  grid-template-columns: auto minmax(0,1fr) auto;
  align-items: start;
  gap: 10px;
  border: 1px solid var(--dsh-mem-border);
  border-radius: 12px;
  padding: 14px;
  margin-bottom: 10px;
}
.dsh-mem-row:hover, .dsh-mem-grid tbody tr:hover { background: var(--dsh-mem-bg-hover); }
.dsh-mem-row[data-current=true], .dsh-mem-grid tr[aria-selected=true] {
  border-color: var(--dsh-mem-accent);
  background: var(--dsh-mem-accent-weak);
}
.dsh-mem-read {
  display: block;
  padding: 0;
  width: 100%;
  text-align: left;
  cursor: pointer;
  font: inherit;
  color: inherit;
  background: transparent;
  border: 0;
  overflow-wrap: anywhere;
}
.dsh-mem-fields {
  display: flex;
  gap: 4px 12px;
  flex-wrap: wrap;
  align-items: center;
  color: var(--dsh-mem-text-2);
  font-size: 12px;
}
.dsh-mem-read strong, .dsh-mem-record strong { font-size: 14px; color: var(--dsh-mem-text-1); }
.dsh-mem-preview {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-height: 1.65;
  margin: 8px 0;
  overflow: hidden;
  white-space: pre-wrap;
}
.dsh-mem-grid { width: 100%; border-spacing: 0; font-size: 12px; }
.dsh-mem-grid th, .dsh-mem-grid td {
  padding: 10px 8px;
  text-align: left;
  white-space: nowrap;
  border-bottom: 1px solid var(--dsh-mem-border);
}
.dsh-mem-grid th { position: sticky; top: 0; background: var(--dsh-mem-bg-pop-base); color: var(--dsh-mem-text-2); }
.dsh-mem-grid td:nth-child(2) { min-width: 180px; width: 100%; white-space: normal; }
.dsh-mem-grid .dsh-mem-preview { -webkit-line-clamp: 2; margin: 4px 0 0; color: var(--dsh-mem-text-2); }
.dsh-mem-split { width: 9px; margin: 0 3px; cursor: col-resize; display: grid; }
.dsh-mem-split::after { content: ''; margin: 0 4px; background: var(--dsh-mem-border); }
.dsh-mem-split:hover::after { background: var(--dsh-mem-accent); }
.dsh-mem-inspector { box-sizing: border-box; max-width: 55%; gap: 10px; flex-shrink: 0; padding: 4px 8px; }
.dsh-mem-links { flex: 1; min-height: 0; overflow: auto; overflow-wrap: anywhere; font-size: 13px; }
.dsh-mem-record { line-height: 1.65; user-select: text; padding: 6px; }
.dsh-mem-record dl {
  margin: 0;
  display: grid;
  grid-template-columns: minmax(68px, 26%) 1fr;
  gap: 6px 10px;
  font-size: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--dsh-mem-border);
}
.dsh-mem-record dt { color: var(--dsh-mem-text-2); }
.dsh-mem-record dd { margin: 0; }
@container memory (max-width: 760px) {
  .dsh-mem-split { display: none; }
  .dsh-mem-inspector {
    position: absolute;
    inset: 0 0 0 auto;
    width: min(100%, 420px) !important;
    max-width: 100%;
    background: var(--dsh-mem-bg-pop-base);
    border-left: 1px solid var(--dsh-mem-border);
    z-index: 100;
    padding: 12px;
  }
}
`;
