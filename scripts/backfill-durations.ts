import { config } from "dotenv";
config({ path: ".env.local" });
config();
import { v2 as cloudinary } from "cloudinary";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { eq } from "drizzle-orm";
import { videos } from "../src/lib/db/schema";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const db = drizzle({ client: neon(process.env.DATABASE_URL!) });

async function main() {
  const allVideos = await db.select().from(videos);
  console.log(`Found ${allVideos.length} videos`);

  for (const v of allVideos) {
    try {
      const asset = await cloudinary.api.resource(v.publicId, { resource_type: "video" });
      const dur = Math.round(Number(asset.duration ?? 0));
      const bytes = asset.bytes ?? 0;
      const version = asset.version ?? v.version;
      const format = asset.format ?? v.format;

      await db
        .update(videos)
        .set({ durationSec: dur, bytes, version, format })
        .where(eq(videos.id, v.id));

      console.log(`  ${v.title}: ${dur}s, ${bytes} bytes, v${version}, ${format}`);
    } catch (e: any) {
      console.error(`  ${v.title}: FAILED - ${e.message}`);
    }
  }
  console.log("Done.");
}
main();
