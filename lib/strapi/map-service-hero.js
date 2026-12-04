function pick(obj, keys) {
  const out = {};
  for (const key of keys) {
    if (obj?.[key] !== undefined && obj?.[key] !== null) out[key] = obj[key];
  }
  return out;
}

function values(list) {
  return (list || []).map((item) => (typeof item === "string" ? item : item?.value)).filter(Boolean);
}

/** Strapi service.hero → ServicePageHero content prop */
export function mapServiceHeroToView(hero) {
  if (!hero) return null;
  const formServices =
    hero.formServices?.map((s) => (typeof s === "string" ? s : s?.value)).filter(Boolean) ||
    hero.form?.services ||
    [];

  return [
    {
      breadcrumbs: (hero.breadcrumbs || [])
        .map((item) => pick(item, ["label", "href"]))
        .filter((item) => item.label),
      slides: (hero.slides || []).map((slide) => ({
        id: slide.slideId || slide.id,
        backgroundImage: slide.backgroundImage,
        financing: {
          eyebrow: slide.eyebrow,
          title: slide.title,
          titleBefore: slide.titleBefore,
          titleHighlightValue: slide.titleHighlightValue,
          titleAfter: slide.titleAfter,
          description: slide.description,
          buttonText: slide.buttonText,
          buttonHref: slide.buttonHref,
          footnote: slide.footnote,
          benefits: slide.benefits || [],
          eyebrowAsBadge: Boolean(
            String(slide.slideId ?? slide.id ?? "").includes("-service"),
          ),
        },
      })),
      form: {
        title: hero.formTitle || hero.form?.title,
        description: hero.formDescription || hero.form?.description,
        buttonText: hero.formButtonText || hero.form?.buttonText,
        defaultService: hero.defaultService || hero.form?.defaultService,
        services: values(formServices.length ? formServices : hero.form?.services),
      },
    },
  ];
}