from PIL import Image

def make_transparent(img_path, out_path):
    img = Image.open(img_path).convert('RGBA')
    datas = img.getdata()

    new_data = []
    for item in datas:
        if item[0] > 240 and item[1] > 240 and item[2] > 240:
            new_data.append((255, 255, 255, 0))
        else:
            new_data.append(item)

    img.putdata(new_data)
    # resize the image to be larger? The user said "and make it medium or large that suites the footer desgin"
    # Actually, CSS handles the size, so high-res is better but it's already 300x74.
    img.save(out_path, 'PNG')

make_transparent(r'c:\Users\mihog\Downloads\cadviory\public\assets\images\TranTrustIcons-300x74.png', r'c:\Users\mihog\Downloads\cadviory\public\assets\images\trust-icons-transparent.png')
