export type Language = 'en' | 'fil';

export interface Translations {
  studioName: string;
  studioCity: string;
  welcomeHeading: string;
  introCopy: string;
  instagramLabel: string;
  whatsappLabel: string;
  q1Label: string;
  q1Placeholder: string;
  q1Error: string;
  q2Label: string;
  sizes: {
    Small: string;
    Medium: string;
    Large: string;
  };
  q2Error: string;
  q3Label: string;
  styles: {
    'Black & Grey': string;
    Colored: string;
  };
  q3Error: string;
  q4Label: string;
  optional: string;
  chooseImage: string;
  imageNote: string;
  replace: string;
  remove: string;
  q5Label: string;
  q5Placeholder: string;
  q5Error: string;
  submitBtn: string;
  awaitingNoImg: string;
  awaitingWithImg: string;
  openWhatsApp: string;
  iveSentIt: string;
  confirmedHeading: string;
  confirmedImageNote: string;
  openWhatsAppChat: string;
  startAnother: string;
  waMessageGreeting: string;
  waMessageIdea: string;
  waMessageSize: string;
  waMessageStyle: string;
  waMessagePlacement: string;
  waMessageRefImage: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    studioName: 'MATT STUDIO',
    studioCity: 'Jeddah',
    welcomeHeading: 'Every tattoo has a story. Let’s start with yours.',
    introCopy:
      'Every piece begins with a personal conversation—built on trust, comfort, and safety, especially for your first tattoo.',
    instagramLabel: 'Instagram',
    whatsappLabel: 'WhatsApp',
    q1Label: 'What would you like to get?',
    q1Placeholder: 'Briefly describe your tattoo idea...',
    q1Error: 'Please describe your tattoo idea.',
    q2Label: 'Size',
    sizes: {
      Small: 'Small',
      Medium: 'Medium',
      Large: 'Large',
    },
    q2Error: 'Please select a size.',
    q3Label: 'Style / Color',
    styles: {
      'Black & Grey': 'Black & Grey',
      Colored: 'Colored',
    },
    q3Error: 'Please select a style.',
    q4Label: 'Reference Image',
    optional: 'Optional',
    chooseImage: 'Attach reference image',
    imageNote: 'Remember to attach this image manually in WhatsApp.',
    replace: 'Replace',
    remove: 'Remove',
    q5Label: 'Placement',
    q5Placeholder: 'Where on your body?',
    q5Error: 'Please enter the placement.',
    submitBtn: 'Send Inquiry',
    awaitingNoImg:
      'Your message is ready in WhatsApp. Please tap send there.',
    awaitingWithImg:
      'Your message is ready in WhatsApp. Tap send there and attach your reference image in the chat.',
    openWhatsApp: 'Open WhatsApp',
    iveSentIt: 'I’ve sent it',
    confirmedHeading:
      'Thank you for reaching out. Matt will get back to you soon.',
    confirmedImageNote:
      'Remember to attach your reference image inside the WhatsApp chat if you haven’t already.',
    openWhatsAppChat: 'Open WhatsApp',
    startAnother: 'New inquiry',
    waMessageGreeting: "Hello Matt, I'd like to share a tattoo inquiry:",
    waMessageIdea: 'Idea',
    waMessageSize: 'Size',
    waMessageStyle: 'Style / Color',
    waMessagePlacement: 'Placement',
    waMessageRefImage:
      'Reference Image: I have a reference image ready to attach in this chat.',
  },
  fil: {
    studioName: 'MATT STUDIO',
    studioCity: 'Jeddah',
    welcomeHeading: 'Bawat tattoo ay may kwento. Simulan natin sa iyo.',
    introCopy:
      'Bawat tattoo ay nagsisimula sa maayos at personal na usapan—nakatuon sa tiwala, ginhawa, at kaligtasan, lalo na kung una mo ito.',
    instagramLabel: 'Instagram',
    whatsappLabel: 'WhatsApp',
    q1Label: 'Ano ang gusto mong ipatattoo?',
    q1Placeholder: 'Ilarawan nang maikli ang iyong ideya...',
    q1Error: 'Pakilarawan ang iyong ideya.',
    q2Label: 'Laki',
    sizes: {
      Small: 'Maliit',
      Medium: 'Katamtaman',
      Large: 'Malaki',
    },
    q2Error: 'Pumili ng laki.',
    q3Label: 'Estilo / Kulay',
    styles: {
      'Black & Grey': 'Black & Grey',
      Colored: 'May Kulay',
    },
    q3Error: 'Pumili ng estilo.',
    q4Label: 'Reference Image',
    optional: 'Opsyonal',
    chooseImage: 'Magdagdag ng reference image',
    imageNote: 'Tandaang i-attach ang larawang ito nang manual sa WhatsApp.',
    replace: 'Palitan',
    remove: 'Alisin',
    q5Label: 'Placement',
    q5Placeholder: 'Saang parte ng katawan?',
    q5Error: 'Ilagay ang placement.',
    submitBtn: 'Ipadala ang Inquiry',
    awaitingNoImg:
      'Handa na ang mensahe mo sa WhatsApp. Pindutin ang send doon.',
    awaitingWithImg:
      'Handa na ang mensahe mo sa WhatsApp. Pindutin ang send at i-attach ang larawan sa chat.',
    openWhatsApp: 'Buksan ang WhatsApp',
    iveSentIt: 'Naipadala ko na',
    confirmedHeading:
      'Salamat sa pakikipag-ugnayan. Babalikan ka ni Matt sa lalong madaling panahon.',
    confirmedImageNote:
      'Tandaang i-attach ang iyong reference image sa WhatsApp chat kung hindi pa.',
    openWhatsAppChat: 'Buksan ang WhatsApp',
    startAnother: 'Bagong inquiry',
    waMessageGreeting: 'Hello Matt, nais kong magpadala ng tattoo inquiry:',
    waMessageIdea: 'Ideya',
    waMessageSize: 'Laki',
    waMessageStyle: 'Estilo / Kulay',
    waMessagePlacement: 'Placement',
    waMessageRefImage:
      'Reference Image: May handa akong reference image na ia-attach dito sa chat.',
  },
};
