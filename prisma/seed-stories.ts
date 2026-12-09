// Adds or updates the Style Stories designs as shop products, so they can be bought.
// Only touches products listed in src/lib/stories.ts. Safe to run again after editing that file.
import { PrismaClient } from "@prisma/client";
import { getFabric } from "../src/lib/fabrics";
import { DESIGNS, SIZES, getStory, productSlug } from "../src/lib/stories";

const prisma = new PrismaClient();
const MADE_TO_ORDER_STOCK = 999;

async function main() {
  const brand = await prisma.brand.upsert({ where: { slug: "vanaivu" }, update: {}, create: { slug: "vanaivu", name: "VANAIVU" } });
  const category = await prisma.productCategory.upsert({
    where: { slug: "style-stories" }, update: {},
    create: { slug: "style-stories", name: "Style Stories", sortOrder: 99 },
  });

  for (const d of DESIGNS) {
    const fabric = getFabric(d.fabric)!;
    const data = {
      name: d.name,
      description: `${d.alt}. Made to order from the ${getStory(d.story).name} story.`,
      price: d.price,
      material: fabric.name,
      composition: fabric.name,
      care: fabric.care.join(". "),
    };
    const product = await prisma.product.upsert({
      where: { slug: productSlug(d) },
      update: data,
      create: {
        ...data, slug: productSlug(d), brandId: brand.id, categoryId: category.id,
        garmentType: "ETHNIC", occasion: "Casual", style: "Contemporary", fit: "Regular",
        sleeve: "NA", neckline: "NA", pattern: "Solid", tryOnEnabled: false,
      },
    });

    await prisma.productImage.deleteMany({ where: { productId: product.id } });
    await prisma.productImage.create({ data: { productId: product.id, url: d.image, alt: d.alt } });

    for (const size of SIZES) {
      const sku = `${productSlug(d)}-${size}`.toUpperCase();
      await prisma.productVariant.upsert({
        where: { sku }, update: {},
        create: { productId: product.id, sku, size, color: "As pictured", colorHex: "#87383f", inventory: { create: { quantity: MADE_TO_ORDER_STOCK } } },
      });
    }
    console.log(`✓ ${d.name}`);
  }
}

main().finally(() => prisma.$disconnect());
