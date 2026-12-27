# python3 crops.py <folder with a.png b.png c.png: OOP reel frames at 4.6, 6.4 and 8.1 s>   straightens the screenshots
import sys; from PIL import Image
for n, off, x0, q in [('a',740,0,[(79,39),(731,51),(721,598),(69,586)]), ('b',460,0,[(71,66),(723,55),(729,406),(76,417)]), ('c',780,0,[(78,97),(729,110),(722,436),(71,424)])]:
    p = [(x*1.35, y*1.35+off) for x, y in q]; w = 1100; h = round(w * (q[3][1]-q[0][1]) / 652)
    im = Image.open(f'{sys.argv[1]}/{n}.png').convert('RGB')
    im.transform((w, h), Image.QUAD, [c for i in (0,3,2,1) for c in p[i]], Image.BICUBIC).save(f'img/{n}.png')
