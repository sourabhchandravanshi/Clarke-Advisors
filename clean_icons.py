from PIL import Image

def clean_image(input_path, output_path):
    # Open the image and convert to RGBA
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()
    
    newData = []
    
    for item in datas:
        # Get RGB values
        r, g, b, a = item
        
        # Determine how white the pixel is
        avg = (r + g + b) / 3
        
        if avg > 230:
            # If it's very white, make it fully transparent
            newData.append((255, 255, 255, 0))
        elif avg > 180:
            # If it's light (anti-aliasing edge), calc progressive transparency
            alpha = int(255 - ((avg - 180) * (255 / 50)))
            # Keep original color but lower alpha
            newData.append((r, g, b, max(0, min(255, alpha))))
        else:
            newData.append(item)
            
    img.putdata(newData)
    img.save(output_path, "PNG")

if __name__ == "__main__":
    clean_image(
        r"c:\Users\mihog\Downloads\cadviory\public\assets\images\TranTrustIcons-300x74.png", 
        r"c:\Users\mihog\Downloads\cadviory\public\assets\images\trust-icons-processed.png"
    )
