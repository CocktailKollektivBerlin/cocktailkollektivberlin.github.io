// Helper used by tools/prepare-images.ps1 (runs on Windows, no extra software needed).
using System;
using System.IO;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Linq;

public static class ImageTools
{
    static ImageCodecInfo Jpeg = ImageCodecInfo.GetImageEncoders().First(c => c.MimeType == "image/jpeg");

    static void SaveJpeg(Bitmap bmp, string path, long quality)
    {
        Directory.CreateDirectory(Path.GetDirectoryName(path));
        var ps = new EncoderParameters(1);
        ps.Param[0] = new EncoderParameter(System.Drawing.Imaging.Encoder.Quality, quality);
        bmp.Save(path, Jpeg, ps);
    }

    static Image LoadOriented(string src)
    {
        var img = Image.FromFile(src);
        if (img.PropertyIdList.Contains(0x0112))
        {
            int o = img.GetPropertyItem(0x0112).Value[0];
            RotateFlipType r = RotateFlipType.RotateNoneFlipNone;
            if (o == 3) r = RotateFlipType.Rotate180FlipNone;
            if (o == 6) r = RotateFlipType.Rotate90FlipNone;
            if (o == 8) r = RotateFlipType.Rotate270FlipNone;
            img.RotateFlip(r);
        }
        return img;
    }

    static Bitmap Draw(Image img, Rectangle srcRect, int w, int h)
    {
        var bmp = new Bitmap(w, h, PixelFormat.Format24bppRgb);
        using (var g = Graphics.FromImage(bmp))
        using (var attr = new ImageAttributes())
        {
            g.InterpolationMode = InterpolationMode.HighQualityBicubic;
            g.PixelOffsetMode = PixelOffsetMode.HighQuality;
            g.SmoothingMode = SmoothingMode.HighQuality;
            attr.SetWrapMode(WrapMode.TileFlipXY);
            g.DrawImage(img, new Rectangle(0, 0, w, h), srcRect.X, srcRect.Y, srcRect.Width, srcRect.Height, GraphicsUnit.Pixel, attr);
        }
        return bmp;
    }

    /// Shrink so the longest side is at most maxLong (never enlarges).
    public static void Resize(string src, string dst, int maxLong, long quality)
    {
        using (var img = LoadOriented(src))
        {
            double s = Math.Min(1.0, (double)maxLong / Math.Max(img.Width, img.Height));
            int w = (int)Math.Round(img.Width * s), h = (int)Math.Round(img.Height * s);
            using (var bmp = Draw(img, new Rectangle(0, 0, img.Width, img.Height), w, h)) SaveJpeg(bmp, dst, quality);
        }
    }

    /// Crop to aspect w:h around focus point (fx, fy in 0..1), then scale to w x h.
    public static void Crop(string src, string dst, int w, int h, double fx, double fy, double zoom, long quality)
    {
        using (var img = LoadOriented(src))
        {
            double target = (double)w / h;
            double cw = img.Width, ch = img.Height;
            if (cw / ch > target) cw = ch * target; else ch = cw / target;
            cw /= zoom; ch /= zoom;
            double x = Math.Max(0, Math.Min(img.Width - cw, fx * img.Width - cw / 2));
            double y = Math.Max(0, Math.Min(img.Height - ch, fy * img.Height - ch / 2));
            using (var bmp = Draw(img, new Rectangle((int)x, (int)y, (int)cw, (int)ch), w, h)) SaveJpeg(bmp, dst, quality);
        }
    }

    // ---------- Logo: greyscale everything except the red cherry ----------

    static Bitmap SinCity(string src)
    {
        var bmp = new Bitmap(src);
        var outBmp = new Bitmap(bmp.Width, bmp.Height, PixelFormat.Format32bppArgb);
        for (int y = 0; y < bmp.Height; y++)
            for (int x = 0; x < bmp.Width; x++)
            {
                Color c = bmp.GetPixel(x, y);
                double r = c.R / 255.0, g = c.G / 255.0, b = c.B / 255.0;
                double max = Math.Max(r, Math.Max(g, b)), min = Math.Min(r, Math.Min(g, b));
                double sat = max == 0 ? 0 : (max - min) / max;
                double hue = 0;
                if (max != min)
                {
                    if (max == r) hue = 60 * (((g - b) / (max - min)) % 6);
                    else if (max == g) hue = 60 * ((b - r) / (max - min) + 2);
                    else hue = 60 * ((r - g) / (max - min) + 4);
                }
                if (hue < 0) hue += 360;
                // cherry lives in the upper middle of the drawing
                bool inCherryZone = x > 470 && x < 580 && y > 205 && y < 300;
                double redness = 0;
                if (inCherryZone && (hue < 20 || hue > 340))
                    redness = Clamp((sat - 0.45) / 0.2) * Clamp((max - 0.40) / 0.15);
                int lum = (int)Math.Round(0.299 * c.R + 0.587 * c.G + 0.114 * c.B);
                int R = (int)Math.Round(lum + (c.R - lum) * redness);
                int G = (int)Math.Round(lum + (c.G - lum) * redness);
                int B = (int)Math.Round(lum + (c.B - lum) * redness);
                outBmp.SetPixel(x, y, Color.FromArgb(c.A, R, G, B));
            }
        bmp.Dispose();
        return outBmp;
    }

    static double Clamp(double v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }

    /// Writes logo.png (transparent), and favicons drawn as a round light "sticker".
    public static void Logo(string src, string outDir, string iconDir)
    {
        Directory.CreateDirectory(outDir);
        Directory.CreateDirectory(iconDir);
        using (var sc = SinCity(src))
        {
            // the drawing itself sits roughly in x 250..835, y 205..825 of the 1024px original
            var crop = new Rectangle(232, 200, 620, 630);
            using (var logo = new Bitmap(620, 630, PixelFormat.Format32bppArgb))
            {
                using (var g = Graphics.FromImage(logo)) g.DrawImage(sc, new Rectangle(0, 0, 620, 630), crop, GraphicsUnit.Pixel);
                logo.Save(Path.Combine(outDir, "logo.png"), ImageFormat.Png);
            }
            foreach (int size in new[] { 16, 32, 48, 180, 192, 512 })
            {
                using (var ic = Sticker(sc, size))
                    ic.Save(Path.Combine(iconDir, "icon-" + size + ".png"), ImageFormat.Png);
            }
            WriteIco(Path.Combine(iconDir, "..", "favicon.ico"), new[] { 16, 32, 48 }.Select(s => Path.Combine(iconDir, "icon-" + s + ".png")).ToArray(), new[] { 16, 32, 48 });
        }
    }

    static Bitmap Sticker(Bitmap sc, int size)
    {
        var bmp = new Bitmap(size, size, PixelFormat.Format32bppArgb);
        using (var g = Graphics.FromImage(bmp))
        {
            g.SmoothingMode = SmoothingMode.AntiAlias;
            g.InterpolationMode = InterpolationMode.HighQualityBicubic;
            g.PixelOffsetMode = PixelOffsetMode.HighQuality;
            g.Clear(Color.Transparent);
            using (var br = new SolidBrush(Color.FromArgb(255, 240, 238, 234))) g.FillEllipse(br, 0, 0, size - 1, size - 1);
            // whole glass inside the disc; small icons get less padding so it stays readable
            Rectangle src = new Rectangle(200, 190, 640, 640);
            double inset = size <= 48 ? 0.03 : 0.09;
            int pad = (int)Math.Round(size * inset), inner = size - 2 * pad;
            g.DrawImage(sc, new Rectangle(pad, pad, inner, inner), src, GraphicsUnit.Pixel);
        }
        return bmp;
    }

    static void WriteIco(string path, string[] pngs, int[] sizes)
    {
        var datas = pngs.Select(File.ReadAllBytes).ToArray();
        using (var fs = new FileStream(path, FileMode.Create))
        using (var w = new BinaryWriter(fs))
        {
            w.Write((short)0); w.Write((short)1); w.Write((short)datas.Length);
            int offset = 6 + 16 * datas.Length;
            for (int i = 0; i < datas.Length; i++)
            {
                w.Write((byte)(sizes[i] >= 256 ? 0 : sizes[i])); w.Write((byte)(sizes[i] >= 256 ? 0 : sizes[i]));
                w.Write((byte)0); w.Write((byte)0); w.Write((short)1); w.Write((short)32);
                w.Write(datas[i].Length); w.Write(offset);
                offset += datas[i].Length;
            }
            foreach (var d in datas) w.Write(d);
        }
    }
}
