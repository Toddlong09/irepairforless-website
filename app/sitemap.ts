import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {

  return [

    {

      url: "https://irepairforless.com/",

      lastModified: new Date(),

      changeFrequency: "weekly",

      priority: 1,

    },

    {

      url: "https://irepairforless.com/services",

      lastModified: new Date(),

      changeFrequency: "weekly",

      priority: 0.9,

    },

    {

      url: "https://irepairforless.com/about",

      lastModified: new Date(),

      changeFrequency: "monthly",

      priority: 0.8,

    },

    {

      url: "https://irepairforless.com/contact",

      lastModified: new Date(),

      changeFrequency: "monthly",

      priority: 0.8,

    },

  ];

}
