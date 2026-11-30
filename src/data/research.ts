export const research = {
  title: 'IA Generativa e PLN na farmacovigilância',
  subtitle: 'Uso de IA Generativa para a farmacovigilância em redes sociais',
  question:
    'Muitas reações adversas a medicamentos nunca chegam aos canais oficiais de notificação, mas aparecem em publicações nas redes sociais. A pesquisa investiga como a IA generativa e o processamento de linguagem natural podem identificar esses relatos e mapear os efeitos adversos.',
  advisor: 'Prof. Fabio Teixeira',
  institution: 'IFSP, Campus Pirituba',
  funding: 'CNPq',
  areas: ['IA Generativa', 'PLN', 'Dados em saúde'],
  status: 'Em andamento, fase de escrita',
  steps: [
    { icon: 'message', title: 'Coleta', text: 'Publicações públicas em redes sociais que mencionam medicamentos' },
    { icon: 'database', title: 'Preparação', text: 'Limpeza e organização dos textos coletados' },
    { icon: 'sparkles', title: 'IA Generativa + PLN', text: 'Identificação de relatos de reações adversas em linguagem natural' },
    { icon: 'grid', title: 'Mapeamento', text: 'Efeitos adversos estruturados para apoiar a farmacovigilância' }
  ]
} as const;
