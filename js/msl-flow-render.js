/**
 * Renders MSL-style animated architecture flows from assets/data/project-flows.json
 */
(function () {
    const DASH_PATH =
        'M5.77 0L0 10H11.55L5.77 0ZM4.77 34V35H6.77V34H5.77H4.77ZM4.77 2.83V3.83H6.77V2.83H5.77H4.77ZM6.77 8.5V7.5H4.77V8.5H5.77H6.77ZM4.77 14.17V15.17H6.77V14.17H5.77H4.77ZM6.77 19.83V18.83H4.77V19.83H5.77H6.77ZM4.77 25.5V26.5H6.77V25.5H5.77H4.77ZM6.77 31.17V30.17H4.77V31.17H5.77H6.77ZM5.77 8.5H4.77V14.17H5.77H6.77V8.5H5.77ZM5.77 19.83H4.77V25.5H5.77H6.77V19.83H5.77ZM5.77 31.17H4.77V34H5.77H6.77V31.17H5.77Z';

    const QUERY_PATH =
        'M10.16 1.5V0H7.16V1.5H8.66H10.16ZM8.66 35.5L17.32 20.5H0L8.66 35.5ZM8.66 1.5H7.16V22H8.66H10.16V1.5H8.66Z';

    function esc(text) {
        return String(text)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function dashSvg(extraClass) {
        return `<svg width="12" height="35" viewBox="0 0 12 35" fill="none" aria-hidden="true" class="msl-flow-dash ${extraClass}"><path d="${DASH_PATH}" fill="#141414"></path></svg>`;
    }

    function dashTrack(direction, offsetPath) {
        const flowClass = direction === 'down' ? 'is-down-flow' : 'is-up-flow';
        const svgClass = direction === 'down' ? 'is-down' : 'is-up';
        return `<span class="msl-flow-arrow-track is-dash ${flowClass}">
            ${dashSvg(svgClass)}
            <i class="msl-flow-particle is-dash" style="--p: 0; offset-path: path('${offsetPath}');"></i>
            <i class="msl-flow-particle is-dash" style="--p: 1; offset-path: path('${offsetPath}');"></i>
        </span>`;
    }

    function buildFlowBoard(cfg) {
        const agentBadge = cfg.agent?.badge
            ? `<span class="msl-flow-card-badge">${esc(cfg.agent.badge)}</span>`
            : '';
        const skillBadge = cfg.skill?.badge
            ? `<span class="msl-flow-card-badge">${esc(cfg.skill.badge)}</span>`
            : '';
        const modelBadge = cfg.model?.badge
            ? `<span class="msl-flow-card-badge">${esc(cfg.model.badge)}</span>`
            : '';
        const kbAccent = cfg.kb?.accent ? ' is-accent' : '';
        const collabCaption = esc(cfg.collabCaption || 'Data Flow/Collaboration');
        const leftRail = esc(cfg.leftRail || 'Upload Knowledge');
        const rightRail = esc(cfg.rightRail || 'Upload Tools');

        return `<div class="msl-flow-board">
            <aside class="msl-flow-rail is-left" aria-hidden="true">
                <span class="msl-flow-particle" style="--p: 0; offset-path: path('M -1 1 H 1 V -1 H -1');"></span>
                <span class="msl-flow-particle" style="--p: 1; offset-path: path('M -1 1 H 1 V -1 H -1');"></span>
                <span class="msl-flow-particle" style="--p: 2; offset-path: path('M -1 1 H 1 V -1 H -1');"></span>
                <div class="msl-flow-elbow is-top"></div>
                <div class="msl-flow-rail-copy"><i class="fas fa-bookmark" aria-hidden="true"></i><span>${leftRail}</span></div>
                <div class="msl-flow-elbow is-bottom"><i class="msl-flow-bracket-arrow"></i></div>
            </aside>
            <div class="msl-flow-stack">
                <article class="msl-flow-card">
                    <span class="msl-flow-card-ico"><i class="fas fa-users" aria-hidden="true"></i></span>
                    <div class="msl-flow-card-body"><div class="msl-flow-card-top"><strong class="msl-flow-card-label">User</strong></div></div>
                </article>
                <div class="msl-flow-connector" aria-hidden="true">
                    <div class="msl-flow-arrows-pair is-captioned">
                        <span class="msl-flow-arrow-track is-query">
                            <svg width="18" height="36" viewBox="0 0 18 36" fill="none" aria-hidden="true" class="msl-flow-query"><path d="${QUERY_PATH}" fill="#FDB606"></path></svg>
                            <i class="msl-flow-particle is-query" style="--p: 0; offset-path: path('M 9 2.2 V 22.3');"></i>
                            <i class="msl-flow-particle is-query" style="--p: 1; offset-path: path('M 9 2.2 V 22.3');"></i>
                        </span>
                        <span class="msl-flow-arrow-caption">User Query</span>
                    </div>
                </div>
                <article class="msl-flow-card">
                    <span class="msl-flow-card-ico"><i class="fas fa-lightbulb" aria-hidden="true"></i></span>
                    <div class="msl-flow-card-body">
                        <div class="msl-flow-card-top"><strong class="msl-flow-card-label">Agent</strong>${agentBadge}</div>
                        <p class="msl-flow-card-sub">${esc(cfg.agent?.sub || 'Orchestration Agent')}</p>
                    </div>
                </article>
                <div class="msl-flow-connector is-split" aria-hidden="true">
                    <div class="msl-flow-arrows-pair is-captioned is-collab">
                        ${dashTrack('up', 'M 6 32.9 V 11.9')}
                        <span class="msl-flow-arrow-caption">${collabCaption}</span>
                    </div>
                    <div class="msl-flow-arrows-pair">
                        ${dashTrack('down', 'M 6 2.1 V 21.7')}
                        ${dashTrack('up', 'M 6 32.9 V 11.9')}
                    </div>
                </div>
                <div class="msl-flow-row is-split">
                    <article class="msl-flow-card">
                        <span class="msl-flow-card-ico"><i class="fas fa-database" aria-hidden="true"></i></span>
                        <div class="msl-flow-card-body">
                            <div class="msl-flow-card-top"><strong class="msl-flow-card-label${kbAccent}">Knowledge Base</strong></div>
                            <p class="msl-flow-card-sub">${esc(cfg.kb?.sub || 'Domain knowledge')}</p>
                        </div>
                    </article>
                    <article class="msl-flow-card">
                        <span class="msl-flow-card-ico"><i class="fas fa-th" aria-hidden="true"></i></span>
                        <div class="msl-flow-card-body">
                            <div class="msl-flow-card-top"><strong class="msl-flow-card-label">Skill / MCP</strong>${skillBadge}</div>
                            <p class="msl-flow-card-sub">${esc(cfg.skill?.sub || 'Tools & connectors')}</p>
                        </div>
                    </article>
                </div>
                <div class="msl-flow-connector is-split" aria-hidden="true">
                    <span></span>
                    <div class="msl-flow-arrows-pair">
                        ${dashTrack('down', 'M 6 2.1 V 21.7')}
                        ${dashTrack('up', 'M 6 32.9 V 11.9')}
                    </div>
                </div>
                <article class="msl-flow-card">
                    <span class="msl-flow-card-ico"><i class="fas fa-cube" aria-hidden="true"></i></span>
                    <div class="msl-flow-card-body">
                        <div class="msl-flow-card-top"><strong class="msl-flow-card-label">Model</strong>${modelBadge}</div>
                        <p class="msl-flow-card-sub">${esc(cfg.model?.sub || 'LLM / ML runtime')}</p>
                    </div>
                </article>
            </div>
            <aside class="msl-flow-rail is-right" aria-hidden="true">
                <span class="msl-flow-particle" style="--p: 0; offset-path: path('M 1 1 H -1 V -1 H 1');"></span>
                <span class="msl-flow-particle" style="--p: 1; offset-path: path('M 1 1 H -1 V -1 H 1');"></span>
                <span class="msl-flow-particle" style="--p: 2; offset-path: path('M 1 1 H -1 V -1 H 1');"></span>
                <div class="msl-flow-elbow is-top"></div>
                <div class="msl-flow-rail-copy"><i class="fas fa-wrench" aria-hidden="true"></i><span>${rightRail}</span></div>
                <div class="msl-flow-elbow is-bottom"><i class="msl-flow-bracket-arrow"></i></div>
            </aside>
        </div>`;
    }

    function mountDiagram(section, flows, flowId) {
        const cfg = flows[flowId];
        const mount = section.querySelector('.msl-flow-mount');
        if (!cfg || !mount) return;

        const leadEl = section.querySelector('.msl-flow-lead--mount');
        if (leadEl && cfg.lead) {
            leadEl.textContent = cfg.lead;
            leadEl.hidden = false;
        }

        mount.innerHTML = buildFlowBoard(cfg);
    }

    document.addEventListener('DOMContentLoaded', () => {
        const sections = document.querySelectorAll('[data-project-flow]');
        if (!sections.length) return;

        fetch('../assets/data/project-flows.json')
            .then((r) => {
                if (!r.ok) throw new Error(`HTTP ${r.status}`);
                return r.json();
            })
            .then((flows) => {
                sections.forEach((section) => {
                    mountDiagram(section, flows, section.getAttribute('data-project-flow'));
                });
            })
            .catch((err) => {
                console.error('Failed to load project flow diagrams:', err);
                sections.forEach((section) => {
                    const mount = section.querySelector('.msl-flow-mount');
                    if (mount) {
                        mount.innerHTML =
                            '<p class="msl-flow-lead">Architecture diagram could not be loaded.</p>';
                    }
                });
            });
    });
})();