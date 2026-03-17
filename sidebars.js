/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: '🤖 Agentes',
      items: [
        'agentes/overview',
        'agentes/bigu',
        'agentes/atlas',
        'agentes/scout',
        'agentes/vox',
        'agentes/forge',
        'agentes/sentinel',
        'agentes/zito',
        'agentes/studlingo',
      ],
    },
    {
      type: 'category',
      label: '🖥️ Mission Control',
      items: [
        'mission-control/overview',
        'mission-control/kanban',
        'mission-control/tasks',
        'mission-control/projects',
        'mission-control/research-contents',
        'mission-control/produced-contents',
      ],
    },
    {
      type: 'category',
      label: '📋 Playbooks',
      items: [
        'playbooks/newsletter',
        'playbooks/reels',
        'playbooks/blog',
        'playbooks/threads-x',
        'playbooks/carrossel',
        'playbooks/youtube',
      ],
    },
    {
      type: 'category',
      label: '🔧 Skills',
      items: [
        'skills/typefully',
        'skills/adaptlypost',
        'skills/supabase',
      ],
    },
    {
      type: 'category',
      label: '📡 API & Integrações',
      items: [
        'api/supabase-schema',
        'api/integracoes',
      ],
    },
  ],
};

module.exports = sidebars;
