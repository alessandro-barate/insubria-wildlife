import { reactive, computed } from "vue";
import { useI18n } from "vue-i18n";

// Importing the carousel images
import socialImg from "./assets/img/homepage/carousel/1-social-promotion.webp";
import volunteerImg from "./assets/img/homepage/carousel/2-volunteering.webp";
import rehabImg from "./assets/img/homepage/carousel/3-wildlife-rehab.webp";
import researchImg from "./assets/img/homepage/carousel/4-research.webp";
import networkImg from "./assets/img/homepage/carousel/5-network.webp";

// Importing the team's members images
import alessiaImg from "./assets/img/team/grid/alessia.webp";
import elenaImg from "./assets/img/team/grid/elena.webp";
import giuliaImg from "./assets/img/team/grid/giulia.webp";
import mauraImg from "./assets/img/team/grid/maura.webp";
import robertoImg from "./assets/img/team/grid/roberto.webp";
import noImageSpeaker from "./assets/img/events/speakers/no-face-speaker.webp";

// Importing the events's images
import event2025Marzo29 from "./assets/img/events/posters/2025/Marzo/29-03-25.webp";
import event2024Novembre27 from "./assets/img/events/posters/2024/Novembre/27-11-24.webp";
import speakerMarcoColombo from "./assets/img/events/speakers/marco-colombo.webp";
import event2025Aprile12 from "./assets/img/events/posters/2025/Aprile/12-04-25.webp";
import event2025Maggio5 from "./assets/img/events/posters/2025/Maggio/30-05-25.webp";
import event2025Aprile29 from "./assets/img/events/posters/2025/Aprile/29-04-25.webp";
import event2025Giugno22 from "./assets/img/events/posters/2025/Giugno/22-06-25.webp";
import event2025Giugno28 from "./assets/img/events/posters/2025/Giugno/28-06-25.webp";
import event2025SetOtt from "./assets/img/events/posters/2025/Settembre-Ottobre/september-october.webp";
import event2025December from "./assets/img/events/posters/2025/Dicembre/december.webp";
import event2025Christmas from "./assets/img/events/posters/2025/Dicembre/christmas.webp";
import event2026Aprile12 from "./assets/img/events/posters/2026/Aprile/12-04-26.webp";
import event2026Maggio29 from "./assets/img/events/posters/2026/Maggio/29-05-26.webp";
import event2026Maggio30 from "./assets/img/events/posters/2026/Maggio/30-05-26.webp";
import event2026GiuLug from "./assets/img/events/posters/2026/Giugno-Luglio/june-july.webp";
import event2026Christmas from "./assets/img/events/posters/2026/Dicembre/christmas.webp";

// Importing the flow chart images
import italianFlowChart from "./assets/img/sos-animal/flow-chart.webp";
import englishFlowChart from "./assets/img/sos-animal/flow-chart-eng.webp";

// Importing the sos cards' images
import sosBox from "./assets/img/sos-animal/cards/1-box.webp";
import sosFoodWater from "./assets/img/sos-animal/cards/2-food-water.webp";
import sosWhoToCall from "./assets/img/sos-animal/cards/3-who-to-call.webp";
import sosNakedMammals from "./assets/img/sos-animal/cards/4-naked-mammals.webp";
import sosFurryMammals from "./assets/img/sos-animal/cards/5-furry-mammals.webp";
import sosNoNestBird from "./assets/img/sos-animal/cards/6-no-nest-bird.webp";
import sosSwift from "./assets/img/sos-animal/cards/7-swift.webp";
import sosBat from "./assets/img/sos-animal/cards/8-bat.webp";

export const store = reactive({
  // Variable for Team's single card, Sos Animals' single card and satispay's qr code
  showDetails: false,

  // Variable for Speaker's single card
  showSpeaker: false,

  // Variable for mobile and desktop viewport
  mobileViewport: false,
  desktopViewport: false,

  // Arrays
  visions: [
    {
      description: computed(() => {
        const { t } = useI18n();
        return t("homepage.vision.visions.0.description");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("homepage.vision.visions.0.alt");
      }),
      image: socialImg,
    },

    {
      description: computed(() => {
        const { t } = useI18n();
        return t("homepage.vision.visions.1.description");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("homepage.vision.visions.1.alt");
      }),
      image: volunteerImg,
    },

    {
      description: computed(() => {
        const { t } = useI18n();
        return t("homepage.vision.visions.2.description");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("homepage.vision.visions.2.alt");
      }),
      image: rehabImg,
    },

    {
      description: computed(() => {
        const { t } = useI18n();
        return t("homepage.vision.visions.3.description");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("homepage.vision.visions.3.alt");
      }),
      image: researchImg,
    },

    {
      description: computed(() => {
        const { t } = useI18n();
        return t("homepage.vision.visions.4.description");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("homepage.vision.visions.4.alt");
      }),
      image: networkImg,
    },
  ],

  members: [
    {
      name: computed(() => {
        const { t } = useI18n();
        return t("team.members.1.name");
      }),
      title: computed(() => {
        const { t } = useI18n();
        return t("team.members.1.title");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("team.members.1.alt");
      }),
      image: alessiaImg,
      description: computed(() => {
        const { t } = useI18n();
        return t("team.members.1.description");
      }),
    },

    {
      name: computed(() => {
        const { t } = useI18n();
        return t("team.members.3.name");
      }),
      title: computed(() => {
        const { t } = useI18n();
        return t("team.members.3.title");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("team.members.3.alt");
      }),
      image: giuliaImg,
      description: computed(() => {
        const { t } = useI18n();
        return t("team.members.3.description");
      }),
    },

    {
      name: computed(() => {
        const { t } = useI18n();
        return t("team.members.2.name");
      }),
      title: computed(() => {
        const { t } = useI18n();
        return t("team.members.2.title");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("team.members.2.alt");
      }),
      image: elenaImg,
      description: computed(() => {
        const { t } = useI18n();
        return t("team.members.2.description");
      }),
    },

    {
      name: computed(() => {
        const { t } = useI18n();
        return t("team.members.4.name");
      }),
      title: computed(() => {
        const { t } = useI18n();
        return t("team.members.4.title");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("team.members.4.alt");
      }),
      image: mauraImg,
      description: computed(() => {
        const { t } = useI18n();
        return t("team.members.4.description");
      }),
    },

    {
      name: computed(() => {
        const { t } = useI18n();
        return t("team.members.5.name");
      }),
      title: computed(() => {
        const { t } = useI18n();
        return t("team.members.5.title");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("team.members.5.alt");
      }),
      image: robertoImg,
      description: computed(() => {
        const { t } = useI18n();
        return t("team.members.5.description");
      }),
    },
  ],

  characteristics: [
    {
      intro: computed(() => {
        const { t } = useI18n();
        return t("insubria.characteristics.0.intro");
      }),
      word: computed(() => {
        const { t } = useI18n();
        return t("insubria.characteristics.0.word");
      }),
      description: computed(() => {
        const { t } = useI18n();
        return t("insubria.characteristics.0.description");
      }),
    },

    {
      intro: computed(() => {
        const { t } = useI18n();
        return t("insubria.characteristics.1.intro");
      }),
      word: computed(() => {
        const { t } = useI18n();
        return t("insubria.characteristics.1.word");
      }),
      description: computed(() => {
        const { t } = useI18n();
        return t("insubria.characteristics.1.description");
      }),
    },

    {
      intro: computed(() => {
        const { t } = useI18n();
        return t("insubria.characteristics.2.intro");
      }),
      word: computed(() => {
        const { t } = useI18n();
        return t("insubria.characteristics.2.word");
      }),
      description: computed(() => {
        const { t } = useI18n();
        return t("insubria.characteristics.2.description");
      }),
    },

    {
      intro: computed(() => {
        const { t } = useI18n();
        return t("insubria.characteristics.3.intro");
      }),
      word: computed(() => {
        const { t } = useI18n();
        return t("insubria.characteristics.3.word");
      }),
      description: computed(() => {
        const { t } = useI18n();
        return t("insubria.characteristics.3.description");
      }),
    },

    {
      intro: computed(() => {
        const { t } = useI18n();
        return t("insubria.characteristics.4.intro");
      }),
      word: computed(() => {
        const { t } = useI18n();
        return t("insubria.characteristics.4.word");
      }),
      description: computed(() => {
        const { t } = useI18n();
        return t("insubria.characteristics.4.description");
      }),
    },
  ],

  events: [
    // Cheetas
    {
      title: computed(() => {
        const { t } = useI18n();
        return t("events.0.title");
      }),
      date: computed(() => {
        const { t } = useI18n();
        return t("events.0.date");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("events.0.alt");
      }),
      location: computed(() => {
        const { t } = useI18n();
        return t("events.0.location");
      }),
      price: computed(() => {
        const { t } = useI18n();
        return t("events.0.price");
      }),
      calendar: computed(() => {
        const { t } = useI18n();
        return t("events.0.calendar");
      }),
      ticket: computed(() => {
        const { t } = useI18n();
        return t("events.0.ticket");
      }),
      year: "2024",
      poster: event2024Novembre27,
      description: computed(() => {
        const { t } = useI18n();
        return t("events.0.description");
      }),

      // Empty array for events with no speakers
      speakers: computed(() => []),
    },

    // Marsh
    {
      title: computed(() => {
        const { t } = useI18n();
        return t("events.1.title");
      }),
      date: computed(() => {
        const { t } = useI18n();
        return t("events.1.date");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("events.1.alt");
      }),
      location: computed(() => {
        const { t } = useI18n();
        return t("events.1.location");
      }),
      price: computed(() => {
        const { t } = useI18n();
        return t("events.1.price");
      }),
      calendar: computed(() => {
        const { t } = useI18n();
        return t("events.1.calendar");
      }),
      ticket: computed(() => {
        const { t } = useI18n();
        return t("events.1.ticket");
      }),
      year: "2025",
      poster: event2025Marzo29,
      description: computed(() => {
        const { t } = useI18n();
        return t("events.1.description");
      }),
      speakers: computed(() => {
        const { t } = useI18n();
        return [
          {
            name: t("events.1.speakers.0.name"),
            image: speakerMarcoColombo,
            description: t("events.1.speakers.0.description"),
          },

          {
            name: t("events.1.speakers.1.name"),
            image: giuliaImg,
            description: t("events.1.speakers.1.description"),
          },

          {
            name: t("events.1.speakers.2.name"),
            image: alessiaImg,
            description: t("events.1.speakers.2.description"),
          },
        ];
      }),
    },

    // Equilibrinatura
    {
      title: computed(() => {
        const { t } = useI18n();
        return t("events.2.title");
      }),
      date: computed(() => {
        const { t } = useI18n();
        return t("events.2.date");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("events.2.alt");
      }),
      location: computed(() => {
        const { t } = useI18n();
        return t("events.2.location");
      }),
      price: computed(() => {
        const { t } = useI18n();
        return t("events.2.price");
      }),
      calendar: computed(() => {
        const { t } = useI18n();
        return t("events.2.calendar");
      }),
      ticket: computed(() => {
        const { t } = useI18n();
        return t("events.2.ticket");
      }),
      year: "2025",
      poster: event2025Aprile12,
      description: computed(() => {
        const { t } = useI18n();
        return t("events.2.description");
      }),

      // Empty array for events with no speakers
      speakers: computed(() => []),
    },

    // Likes in the savannah
    {
      title: computed(() => {
        const { t } = useI18n();
        return t("events.3.title");
      }),
      date: computed(() => {
        const { t } = useI18n();
        return t("events.3.date");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("events.3.alt");
      }),
      location: computed(() => {
        const { t } = useI18n();
        return t("events.3.location");
      }),
      price: computed(() => {
        const { t } = useI18n();
        return t("events.3.price");
      }),
      calendar: computed(() => {
        const { t } = useI18n();
        return t("events.3.calendar");
      }),
      ticket: computed(() => {
        const { t } = useI18n();
        return t("events.3.ticket");
      }),
      year: "2025",
      poster: event2025Aprile29,
      description: computed(() => {
        const { t } = useI18n();
        return t("events.3.description");
      }),

      speakers: computed(() => {
        const { t } = useI18n();
        return [
          {
            name: t("events.3.speakers.0.name"),
            image: alessiaImg,
            description: t("events.1.speakers.2.description"),
          },
          {
            name: t("events.3.speakers.1.name"),
            image: giuliaImg,
            description: t("events.1.speakers.1.description"),
          },
          {
            name: t("events.3.speakers.2.name"),
            image: noImageSpeaker,
            description: t("events.3.speakers.2.description"),
          },
        ];
      }),
    },

    // Fireflies
    {
      title: computed(() => {
        const { t } = useI18n();
        return t("events.4.title");
      }),
      date: computed(() => {
        const { t } = useI18n();
        return t("events.4.date");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("events.4.alt");
      }),
      location: computed(() => {
        const { t } = useI18n();
        return t("events.4.location");
      }),
      price: computed(() => {
        const { t } = useI18n();
        return t("events.4.price");
      }),
      calendar: computed(() => {
        const { t } = useI18n();
        return t("events.4.calendar");
      }),
      ticket: computed(() => {
        const { t } = useI18n();
        return t("events.4.ticket");
      }),
      year: "2025",
      poster: event2025Maggio5,
      description: computed(() => {
        const { t } = useI18n();
        return t("events.4.description");
      }),

      // Empty array for events with no speakers
      speakers: computed(() => {
        const { t } = useI18n();
        return [
          {
            name: t("events.4.speakers.0.name"),
            image: robertoImg,
            description: t("events.4.speakers.0.description"),
          },
        ];
      }),
    },

    // BioBlitz
    {
      title: computed(() => {
        const { t } = useI18n();
        return t("events.5.title");
      }),
      date: computed(() => {
        const { t } = useI18n();
        return t("events.5.date");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("events.5.alt");
      }),
      location: computed(() => {
        const { t } = useI18n();
        return t("events.5.location");
      }),
      price: computed(() => {
        const { t } = useI18n();
        return t("events.5.price");
      }),
      calendar: computed(() => {
        const { t } = useI18n();
        return t("events.5.calendar");
      }),
      ticket: computed(() => {
        const { t } = useI18n();
        return t("events.5.ticket");
      }),
      year: "2025",
      poster: event2025Giugno22,
      description: computed(() => {
        const { t } = useI18n();
        return t("events.5.description");
      }),

      speakers: computed(() => []),
    },

    // CurioCity
    {
      title: computed(() => {
        const { t } = useI18n();
        return t("events.6.title");
      }),
      date: computed(() => {
        const { t } = useI18n();
        return t("events.6.date");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("events.6.alt");
      }),
      location: computed(() => {
        const { t } = useI18n();
        return t("events.6.location");
      }),
      price: computed(() => {
        const { t } = useI18n();
        return t("events.6.price");
      }),
      calendar: computed(() => {
        const { t } = useI18n();
        return t("events.6.calendar");
      }),
      ticket: computed(() => {
        const { t } = useI18n();
        return t("events.6.ticket");
      }),
      year: "2025",
      poster: event2025Giugno28,
      description: computed(() => {
        const { t } = useI18n();
        return t("events.6.description");
      }),

      speakers: computed(() => []),
    },

    // BioTalks 2025
    {
      title: computed(() => {
        const { t } = useI18n();
        return t("events.7.title");
      }),
      date: computed(() => {
        const { t } = useI18n();
        return t("events.7.date");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("events.7.alt");
      }),
      location: computed(() => {
        const { t } = useI18n();
        return t("events.7.location");
      }),
      price: computed(() => {
        const { t } = useI18n();
        return t("events.7.price");
      }),
      calendar: computed(() => {
        const { t } = useI18n();
        return t("events.7.calendar");
      }),
      ticket: computed(() => {
        const { t } = useI18n();
        return t("events.7.ticket");
      }),
      year: "2025",
      poster: event2025SetOtt,
      description: computed(() => {
        const { t } = useI18n();
        return t("events.7.description");
      }),

      speakers: computed(() => []),
    },

    // December events
    {
      title: computed(() => {
        const { t } = useI18n();
        return t("events.8.title");
      }),
      date: computed(() => {
        const { t } = useI18n();
        return t("events.8.date");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("events.8.alt");
      }),
      location: computed(() => {
        const { t } = useI18n();
        return t("events.8.location");
      }),
      price: computed(() => {
        const { t } = useI18n();
        return t("events.8.price");
      }),
      calendar: computed(() => {
        const { t } = useI18n();
        return t("events.8.calendar");
      }),
      ticket: computed(() => {
        const { t } = useI18n();
        return t("events.8.ticket");
      }),
      year: "2025",
      poster: event2025December,
      description: computed(() => {
        const { t } = useI18n();
        return t("events.8.description");
      }),

      // Empty array for events with no speakers
      speakers: computed(() => []),
    },

    // Christmas 2025
    {
      title: computed(() => {
        const { t } = useI18n();
        return t("events.9.title");
      }),
      date: computed(() => {
        const { t } = useI18n();
        return t("events.9.date");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("events.9.alt");
      }),
      location: computed(() => {
        const { t } = useI18n();
        return t("events.9.location");
      }),
      price: computed(() => {
        const { t } = useI18n();
        return t("events.9.price");
      }),
      calendar: computed(() => {
        const { t } = useI18n();
        return t("events.9.calendar");
      }),
      ticket: computed(() => {
        const { t } = useI18n();
        return t("events.9.ticket");
      }),
      year: "2025",
      poster: event2025Christmas,
      description: computed(() => {
        const { t } = useI18n();
        return t("events.9.description");
      }),

      // Empty array for events with no speakers
      speakers: computed(() => []),
    },

    // Wild Watercolor
    {
      title: computed(() => {
        const { t } = useI18n();
        return t("events.10.title");
      }),
      date: computed(() => {
        const { t } = useI18n();
        return t("events.10.date");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("events.10.alt");
      }),
      location: computed(() => {
        const { t } = useI18n();
        return t("events.10.location");
      }),
      price: computed(() => {
        const { t } = useI18n();
        return t("events.10.price");
      }),
      calendar: computed(() => {
        const { t } = useI18n();
        return t("events.10.calendar");
      }),
      ticket: computed(() => {
        const { t } = useI18n();
        return t("events.10.ticket");
      }),
      year: "2026",
      poster: event2026Aprile12,
      description: computed(() => {
        const { t } = useI18n();
        return t("events.10.description");
      }),

      // Empty array for events with no speakers
      speakers: computed(() => []),
    },

    // Fireflies and photography
    {
      title: computed(() => {
        const { t } = useI18n();
        return t("events.11.title");
      }),
      date: computed(() => {
        const { t } = useI18n();
        return t("events.11.date");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("events.11.alt");
      }),
      location: computed(() => {
        const { t } = useI18n();
        return t("events.11.location");
      }),
      price: computed(() => {
        const { t } = useI18n();
        return t("events.11.price");
      }),
      calendar: computed(() => {
        const { t } = useI18n();
        return t("events.11.calendar");
      }),
      ticket: computed(() => {
        const { t } = useI18n();
        return t("events.11.ticket");
      }),
      year: "2026",
      poster: event2026Maggio29,
      description: computed(() => {
        const { t } = useI18n();
        return t("events.11.description");
      }),

      // Empty array for events with no speakers
      speakers: computed(() => []),
    },

    // Walking among the fireflies
    {
      title: computed(() => {
        const { t } = useI18n();
        return t("events.12.title");
      }),
      date: computed(() => {
        const { t } = useI18n();
        return t("events.12.date");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("events.12.alt");
      }),
      location: computed(() => {
        const { t } = useI18n();
        return t("events.12.location");
      }),
      price: computed(() => {
        const { t } = useI18n();
        return t("events.12.price");
      }),
      calendar: computed(() => {
        const { t } = useI18n();
        return t("events.12.calendar");
      }),
      ticket: computed(() => {
        const { t } = useI18n();
        return t("events.12.ticket");
      }),
      year: "2026",
      poster: event2026Maggio30,
      description: computed(() => {
        const { t } = useI18n();
        return t("events.12.description");
      }),

      // Empty array for events with no speakers
      speakers: computed(() => []),
    },

    // Biotalks 2026
    {
      title: computed(() => {
        const { t } = useI18n();
        return t("events.13.title");
      }),
      date: computed(() => {
        const { t } = useI18n();
        return t("events.13.date");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("events.13.alt");
      }),
      location: computed(() => {
        const { t } = useI18n();
        return t("events.13.location");
      }),
      price: computed(() => {
        const { t } = useI18n();
        return t("events.13.price");
      }),
      calendar: computed(() => {
        const { t } = useI18n();
        return t("events.13.calendar");
      }),
      ticket: computed(() => {
        const { t } = useI18n();
        return t("events.13.ticket");
      }),
      year: "2026",
      poster: event2026GiuLug,
      description: computed(() => {
        const { t } = useI18n();
        return t("events.13.description");
      }),

      // Empty array for events with no speakers
      speakers: computed(() => []),
    },

    // Christmas 2026
    {
      title: computed(() => {
        const { t } = useI18n();
        return t("events.14.title");
      }),
      date: computed(() => {
        const { t } = useI18n();
        return t("events.14.date");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("events.14.alt");
      }),
      location: computed(() => {
        const { t } = useI18n();
        return t("events.14.location");
      }),
      price: computed(() => {
        const { t } = useI18n();
        return t("events.14.price");
      }),
      calendar: computed(() => {
        const { t } = useI18n();
        return t("events.14.calendar");
      }),
      ticket: computed(() => {
        const { t } = useI18n();
        return t("events.14.ticket");
      }),
      year: "2026",
      poster: event2026Christmas,
      description: computed(() => {
        const { t } = useI18n();
        return t("events.14.description");
      }),

      // Empty array for events with no speakers
      speakers: computed(() => []),
    },
  ],

  flowChart: [
    {
      nameIta: italianFlowChart,
    },

    {
      nameEng: englishFlowChart,
    },
  ],

  sosCards: [
    {
      title: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.0.title");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.0.alt");
      }),
      image: sosBox,
      description: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.0.description");
      }),
    },

    {
      title: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.1.title");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.1.alt");
      }),
      image: sosFoodWater,
      description: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.1.description");
      }),
    },

    {
      title: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.2.title");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.2.alt");
      }),
      image: sosWhoToCall,
      description: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.2.description");
      }),
    },

    {
      title: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.3.title");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.3.alt");
      }),
      image: sosNakedMammals,
      description: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.3.description");
      }),
    },

    {
      title: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.4.title");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.4.alt");
      }),
      image: sosFurryMammals,
      description: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.4.description");
      }),
    },

    {
      title: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.5.title");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.5.alt");
      }),
      image: sosNoNestBird,
      description: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.5.description");
      }),
    },

    {
      title: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.6.title");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.6.alt");
      }),
      image: sosSwift,
      description: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.6.description");
      }),
    },

    {
      title: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.7.title");
      }),
      alt: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.7.alt");
      }),
      image: sosBat,
      description: computed(() => {
        const { t } = useI18n();
        return t("sosAnimals.sosCards.7.description");
      }),
    },
  ],

  footer: [
    {
      firstTitle: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.firstPoint.title");
      }),
      firstText: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.firstPoint.text");
      }),
    },

    {
      secondTitle: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.secondPoint.title");
      }),
      secondText: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.secondPoint.text");
      }),
    },

    {
      thirdTitle: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.thirdPoint.title");
      }),
      thirdText: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.thirdPoint.text");
      }),
    },

    {
      fourthTitle: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.fourthPoint.title");
      }),
      fourthText: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.fourthPoint.text");
      }),
    },

    {
      fifthTitle: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.fifthPoint.title");
      }),
      fifthText: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.fifthPoint.text");
      }),
    },

    {
      sixthTitle: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.sixthPoint.title");
      }),
      sixthText: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.sixthPoint.text");
      }),
    },

    {
      seventhTitle: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.seventhPoint.title");
      }),
      seventhText: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.seventhPoint.text");
      }),
    },

    {
      eigthTitle: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.eigthPoint.title");
      }),
      eigthText: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.eigthPoint.text");
      }),
    },

    {
      ninethTitle: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.ninethPoint.title");
      }),
      ninethText: computed(() => {
        const { t } = useI18n();
        return t("footer.privacy.description.ninethPoint.text");
      }),
    },
  ],
});
