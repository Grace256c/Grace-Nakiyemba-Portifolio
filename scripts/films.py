"""Encode the selected local takes. Raw captures stay outside the build."""
import subprocess as sp
from pathlib import Path
import json
from concurrent.futures import ThreadPoolExecutor

# Input take, clean in/out, running time, poster, product, chapter descriptions.
takes = {
'sauti-yo':('sauti-yo2',5.8,53,60,'sauti-yo-b1','Sauti Yo',['Choose Work & Employment','Explore a pay dispute','Select a work arrangement','Choose action taken so far','Read the suggested next steps']),
'wano256':('local',3.2,31,45,'local0','WANO256 LocalLink',['Search the destination catalogue','Filter by district','Open Lake Bunyonyi','Read and save a demo story','Find it in Saved stories']),
'mwalimu':('mwalimu2',10.4,39,45,'mwalimu-b3','Mwalimu / Musomesa',['Choose P7 revision','Select Mathematics','Open the 2025 sample paper','Inspect the sample PDF','Review the study material']),
'netsage':('netsage',6.1,28,45,'netsage0','NetSage',['Inspect a simulated outage','Trace infrastructure health','Compare latency and packet loss','Review the incident details','Review active alerts']),
'amanicare':('amanicare',5.8,18,25,'amanicare1','AmaniCare',['Public app introduction','Step through onboarding','Explore the assistant introduction','Review available access options','See the feature-phone option']),
'open-source':('open-source',3.8,24,35,'open-source0','Open Data Ensemble',['Community website tour','Explore data synchronisation','Inspect the analysis tools','Return to collection','Open the feedback form']),
}
out=Path('public/media')
out.mkdir(exist_ok=True)
def run(*args):
 sp.run(['ffmpeg','-nostdin','-loglevel','error','-y',*map(str,args)],check=True)
def edit(k):
 take,start,end,seconds,poster,title,chapters=takes[k]
 dur=seconds-2
 src=Path('review.local/raw')/(take+'.webm')
 run('-i','review.local/frames/'+poster+'.jpg','-quality',89,out/(k+'.webp'))
 filt=f'setpts=(PTS-STARTPTS)*{dur/(end-start)},fps=24,scale=1152:648,pad=1280:720:64:0:color=0x10282d,tpad=stop_mode=clone:stop_duration=3,drawbox=x=64:y=672:w=5:h=25:color=0xf4bb77:t=fill'
 def label(text,x,y,size,a,b):
  return f",drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf:text='{text}':x={x}:y={y}:fontsize={size}:fontcolor=white:enable='between(t,{a},{b})'"
 filt+=label(title,84,672,23,0,dur)
 for i,chapter in enumerate(chapters):
  filt+=label(chapter,'w-tw-64',672,22,dur*i/5,dur*(i+1)/5)
 filt+=f",drawbox=x=0:y=0:w=iw:h=ih:color=0x10282d:t=fill:enable='gte(t,{dur})'"
 filt+=label(title,'(w-tw)/2',295,50,dur,seconds)+label('Grace Nakiyemba    /    Engineering portfolio','(w-tw)/2',382,25,dur,seconds)
 filt+=f',fade=in:d=0.3,fade=out:st={seconds-0.5}:d=0.5'
 run('-ss',start,'-t',end-start,'-i',src,'-i',next(Path('review.local/audio').glob('*.wav')),'-map','0:v','-map','1:a','-c:a','aac','-b:a','112k','-af',f'afade=t=in:d=1,afade=t=out:st={seconds-2}:d=2','-vf',filt,'-t',seconds,'-threads',3,'-c:v','libx264','-pix_fmt','yuv420p','-crf',20,'-preset','veryfast','-movflags','+faststart',out/(k+'.mp4'))
 run('-ss',seconds*.25,'-i',out/(k+'.mp4'),'-an','-t',7,'-vf','scale=800:450,fps=18,fade=in:d=0.3,fade=out:st=6.6:d=0.4','-threads',2,'-c:v','libx264','-crf',24,'-movflags','+faststart',out/(k+'-preview.mp4'))
 print(k,flush=True)
if __name__=='__main__':
 with ThreadPoolExecutor(2) as pool:
  list(pool.map(edit,takes))
 Path('src/films.json').write_text(json.dumps({k:dict(title=v[5],seconds=v[3],chapters=v[6]) for k,v in takes.items()},indent=2)+'\n')
