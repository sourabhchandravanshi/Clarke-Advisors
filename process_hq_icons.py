from PIL import Image

def make_transparent_hq(input_path, output_path):
    # Open the high-quality source image
    img = Image.open(input_path).convert("RGBA")
    data = img.getdata()
    
    new_data = []
    
    # We want to make the white background transparent.
    # To handle anti-aliasing (edges that blend into white), we map the luminance 
    # of "near white" pixels to an alpha value, rather than a hard cutoff.
    for item in data:
        r, g, b, a = item
        
        # Calculate how close to white the pixel is
        avg = (r + g + b) / 3.0
        
        # If it's a completely black or dark pixel, A remains 255.
        # If it's completely white (255), A becomes 0.
        # Let's say anything brighter than 220 starts gaining transparency.
        # This keeps the colored logos vibrant but softens the white fringes.
        if avg > 230:
            # Map avg 230..255 -> alpha 255..0
            # alpha = 255 * (255 - avg) / 25
            alpha = int(255 * (255 - avg) / 25)
            # We can also keep the original color, just reduce opacity
            new_data.append((r, g, b, alpha))
        else:
            new_data.append((r, g, b, a))
            
    img.putdata(new_data)
    img.save(output_path, "PNG")
    print(f"Processed: {output_path}")

input_file = r"c:\Users\mihog\Downloads\cadviory\public\assets\images\trust-icons-clean.png"
output_file = r"c:\Users\mihog\Downloads\cadviory\public\assets\images\trust-icons-hq.png"

make_transparent_hq(input_file, output_file)
