/* Mini detector de demonstração: um dicionário simples, rodando no navegador.
   NÃO é o modelo da pesquisa; serve só para mostrar a ideia de "texto informal → dado estruturado". */
import type { Lang } from '../i18n';

export interface Lexicon {
  drugs: string[];
  effects: { says: string[]; term: string }[];
  examples: string[];
}

export const lexicon: Record<Lang, Lexicon> = {
  pt: {
    drugs: ['dipirona', 'paracetamol', 'ibuprofeno', 'amoxicilina', 'omeprazol', 'losartana', 'metformina', 'sertralina', 'fluoxetina', 'insulina', 'aspirina', 'dorflex', 'neosaldina', 'novalgina', 'buscopan', 'rivotril'],
    effects: [
      { says: ['estômago embrulhado', 'estomago embrulhado', 'enjoo', 'enjoada', 'enjoado', 'ânsia', 'náusea'], term: 'Náusea' },
      { says: ['dor no coco', 'dor de cabeça', 'cabeça explodindo'], term: 'Cefaleia' },
      { says: ['tontura', 'tonta', 'tonto', 'zonza', 'zonzo'], term: 'Tontura' },
      { says: ['coceira', 'coçando', 'cocando'], term: 'Prurido' },
      { says: ['manchas vermelhas', 'vermelhidão', 'alergia na pele'], term: 'Eritema' },
      { says: ['sonolência', 'sonolenta', 'sonolento', 'morrendo de sono'], term: 'Sonolência' },
      { says: ['não consigo dormir', 'nao consigo dormir', 'insônia', 'insonia'], term: 'Insônia' },
      { says: ['dor de barriga', 'dor na barriga'], term: 'Dor abdominal' },
      { says: ['diarreia', 'caganeira', 'intestino solto'], term: 'Diarreia' },
      { says: ['vomitei', 'vômito', 'vomitando'], term: 'Vômito' },
      { says: ['boca seca'], term: 'Xerostomia' },
      { says: ['coração acelerado', 'coração disparado', 'taquicardia'], term: 'Taquicardia' },
      { says: ['inchaço', 'inchada', 'inchado'], term: 'Edema' }
    ],
    examples: [
      'tomei dipirona e fiquei com o estômago embrulhado',
      'comecei a sertralina e agora não consigo dormir, e ainda fico tonta',
      'depois da amoxicilina apareceram umas manchas vermelhas e muita coceira'
    ]
  },
  en: {
    drugs: ['ibuprofen', 'acetaminophen', 'paracetamol', 'tylenol', 'advil', 'aspirin', 'amoxicillin', 'omeprazole', 'metformin', 'sertraline', 'fluoxetine', 'prozac', 'insulin', 'losartan'],
    effects: [
      { says: ['stomach’s been churning', "stomach's been churning", 'stomach churning', 'nauseous', 'queasy', 'sick to my stomach', 'nausea'], term: 'Nausea' },
      { says: ['splitting head', 'headache', 'pounding head'], term: 'Headache' },
      { says: ['dizzy', 'lightheaded', 'dizziness'], term: 'Dizziness' },
      { says: ['itchy', 'itching'], term: 'Pruritus' },
      { says: ['red spots', 'rash'], term: 'Rash' },
      { says: ['drowsy', 'so sleepy', 'sleepy'], term: 'Somnolence' },
      { says: ["can't sleep", 'can’t sleep', 'insomnia'], term: 'Insomnia' },
      { says: ['stomach ache', 'stomachache', 'tummy ache'], term: 'Abdominal pain' },
      { says: ['diarrhea', 'diarrhoea'], term: 'Diarrhoea' },
      { says: ['threw up', 'throwing up', 'vomiting'], term: 'Vomiting' },
      { says: ['dry mouth'], term: 'Dry mouth' },
      { says: ['racing heart', 'heart racing', 'heart pounding'], term: 'Tachycardia' },
      { says: ['swollen', 'swelling'], term: 'Oedema' }
    ],
    examples: [
      'took ibuprofen and my stomach’s been churning',
      'started sertraline and now I can’t sleep, and I feel dizzy',
      'after the amoxicillin I got red spots and I’m so itchy'
    ]
  },
  es: {
    drugs: ['dipirona', 'metamizol', 'paracetamol', 'ibuprofeno', 'aspirina', 'amoxicilina', 'omeprazol', 'metformina', 'sertralina', 'fluoxetina', 'insulina', 'losartán', 'losartan'],
    effects: [
      { says: ['se me revolvió el estómago', 'se me revolvio el estomago', 'revuelto el estómago', 'náuseas', 'nauseas', 'náusea'], term: 'Náusea' },
      { says: ['dolor de coco', 'dolor de cabeza'], term: 'Cefalea' },
      { says: ['mareo', 'mareada', 'mareado'], term: 'Mareo' },
      { says: ['picazón', 'picazon', 'comezón', 'comezon'], term: 'Prurito' },
      { says: ['manchas rojas', 'sarpullido', 'ronchas'], term: 'Exantema' },
      { says: ['somnolencia', 'mucho sueño', 'muerta de sueño'], term: 'Somnolencia' },
      { says: ['no puedo dormir', 'insomnio'], term: 'Insomnio' },
      { says: ['dolor de barriga', 'dolor de panza', 'dolor de estómago'], term: 'Dolor abdominal' },
      { says: ['diarrea'], term: 'Diarrea' },
      { says: ['vomité', 'vomite', 'vómito', 'vomitando'], term: 'Vómito' },
      { says: ['boca seca'], term: 'Xerostomía' },
      { says: ['corazón acelerado', 'taquicardia'], term: 'Taquicardia' },
      { says: ['hinchazón', 'hinchada', 'hinchado'], term: 'Edema' }
    ],
    examples: [
      'tomé dipirona y se me revolvió el estómago',
      'empecé la sertralina y ahora no puedo dormir, y tengo mareo',
      'después de la amoxicilina me salieron manchas rojas y mucha picazón'
    ]
  }
};
