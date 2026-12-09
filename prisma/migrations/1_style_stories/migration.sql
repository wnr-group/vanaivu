-- Customer choices for made-to-order Style Stories designs. Additive only.
ALTER TABLE "CartItem" ADD COLUMN "customisation" TEXT;
ALTER TABLE "OrderItem" ADD COLUMN "customisation" TEXT;
