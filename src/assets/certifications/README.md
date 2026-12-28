# Certificate Images

Drop your certificate images into this folder — they are automatically compressed to `.webp` on `npm run dev` / `npm run build` and displayed in the left preview panel when hovering each row in **Certifications**.

## Matching Filenames
Include the certificate's `imageKeyword` in the filename:
- `ros-2.jpg` → **ROS 2 Foundations**
- `essentials-automation.jpg` → **Certified Essentials Automation Professional**
- `fusion-360-01.jpg`, `fusion-360-02.jpg`, `fusion-360-03.jpg`... → **Autodesk Fusion 360 Skills Bundle** *(automatically becomes a carousel with `←` / `→` arrows!)*
- `robotic-os.jpg` → **Robotic OS Certification**

To add a new certificate, append one entry to `src/content/certifications.ts` and drop its image(s) here.
