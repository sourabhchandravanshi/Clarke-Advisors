from PIL import Image

def clean_checkerboard_bg(input_path, output_path):
    # Open the image and convert to RGBA
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()
    
    newData = []
    
    for item in datas:
        r, g, b, a = item
        
        # The user's new image appears to have a fake "transparent" checkerboard
        # Let's detect the light grays/whites of the checkerboard pattern
        # True (checkerboard) white is often 255,255,255 and the gray is ~204,204,204
        
        # Calculate grayscale average
        avg = (r + g + b) / 3
        
        # If it's pure white or very light gray (like the checkerboard pattern)
        # And importantly, lacks strong color saturation
        
        color_variance = max(abs(r-g), abs(r-b), abs(g-b))
        
        if avg > 200 and color_variance < 15:
            # It's part of the fake transparency checkerboard or white bg
            newData.append((255, 255, 255, 0))
        elif avg > 170 and color_variance < 15:
             # Semi-transparent edge of the light gray
             alpha = int(255 - ((avg - 170) * (255 / 30)))
             newData.append((r, g, b, max(0, min(255, alpha))))
        else:
            # Keep original logo colors (blues, reds, golds)
            newData.append(item)
            
    img.putdata(newData)
    img.save(output_path, "PNG")

if __name__ == "__main__":
    # We will grab the uploaded image from the gemini context directory directly
    # since we cannot access the local user drive path directly but we can
    # reach the workspace. Actually, let's use the full downloaded image from the previous run
    # Wait, the user uploaded a NEW image in the prompt. I need to get its path.
    pass
