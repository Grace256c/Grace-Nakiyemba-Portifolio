"""Build a 24-second introduction from the six edited walkthroughs."""
from films import out, run, takes, Path

inputs = []
streams = []
for i, (name, offset) in enumerate(zip(takes, [26, 17, 24, 13, 6, 8])):
    inputs.extend(['-ss', offset, '-t', 4, '-i', out / (name + '.mp4')])
    streams.append(f'[{i}:v]')
music = next(Path('review.local/audio').glob('*.wav'))
timeline = ''.join(streams) + 'concat=n=6:v=1:a=0,fade=in:d=0.3,fade=out:st=23.5:d=0.5[v]'
run(*inputs, '-i', music, '-filter_complex', timeline, '-map', '[v]', '-map', '6:a',
    '-af', 'afade=in:d=0.5,afade=out:st=22:d=2', '-t', 24, '-c:a', 'aac',
    '-b:a', '112k', '-c:v', 'libx264', '-crf', 20, '-preset', 'fast',
    '-movflags', '+faststart', out / 'reel.mp4')
