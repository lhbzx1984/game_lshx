import numpy as np
from scipy import signal
from scipy.io.wavfile import write
from pathlib import Path
out=Path(__file__).parent/'public'/'samples'
out.mkdir(exist_ok=True)
r=np.random.default_rng(334)
sr=44100
t=np.arange(sr*2)/sr
def band(lo,hi):
 x=signal.sosfilt(signal.butter(3,[lo,hi],fs=sr,btype='bandpass',output='sos'),r.normal(size=len(t)))
 return x/x.std()
def delay(x,s):
 k=int(sr*s);return np.pad(x,(k,0))[:len(t)]
def env(d,a=.002):
 return np.exp(-t/d)*(1-np.exp(-t/a))
def note(f,d):return np.sin(2*np.pi*f*t)*env(d)
def boom(f=60):return np.sin(2*np.pi*(f*t+3.8*(1-np.exp(-t*58))))*env(.082)
def metal(f,d):
 return sum(note(f*m,d/(1+m*.17))/m**.63 for m in [1,1.421,2.68,3.52,4.87,6.2])
def swipe(speed):
 x=0
 for i,f in enumerate([400,980,2400,3900,1800,850,320,160]):
  x+=band(f*.57,f*1.36)*np.exp(-((t-(.025+i*.022)*speed)/(.033*speed))**2)*[.18,.25,.4,.25,.52,.92,.79,.4][i]
 return x
def save(key,x,duration,g=.77,tail=.085):
 x=np.tanh(x/(np.max(abs(x))*.6))
 reverb=band(220,6200)*env(tail,.013)
 x+=signal.fftconvolve(x,reverb/np.linalg.norm(reverb))[:len(t)]*.19
 x=x[:int(sr*duration)]
 x[-1100:]*=np.linspace(1,0,1100)
 write(out/(key+'.wav'),sr,(x*g*32767/max(abs(x))).astype('int16'))
grit=sum(delay(band(1300,7400)*env(.004,.0004),r.uniform(.012,.15)) for i in range(18))
rock=band(90,420)*env(.044)+grit*.19
crack=band(650,9800)*env(.012,.0003)
save('jump',.6*rock+swipe(.75)*.42,.39,.48)
save('land',boom(82)+rock+crack*.3,.47,.62)
save('roll',swipe(1.5)*.36+delay(rock*.7,.19),.54,.52)
save('slash',swipe(.78)+delay(metal(1860,.075)*.14,.08),.43,.58)
save('rising',swipe(.94)+delay(metal(1460,.12)*.34,.09),.51,.62)
save('heavy',swipe(1.36)+delay(boom(71)+rock*.47,.17),.68,.78)
save('hit',boom(69)*1.7+crack+rock*.67+delay(metal(770,.107)*.56,.009),.55)
save('cut',boom(89)*1.2+crack*.82+delay(band(230,1450)*env(.035),.018)+metal(1320,.068)*.31,.41)
save('guard',metal(1180,.34)+metal(810,.18)*.47+crack*.75+boom(145)*.5,.95,.63,.17)
save('hurt',boom(53)+rock*.96+delay(crack*.48,.04),.46,.66)
save('slam',boom(42)*2+rock+delay(rock*.74,.102)+band(45,175)*env(.22)*.77,.92,.82,.23)
save('ultimate',sum(delay(swipe(.58)*.61+delay(metal(890+73*i,.095)*.57,.064),i*.17) for i in range(7))+delay(boom(47)*2.4+rock,1.16),1.94,.84,.21)
save('morph',band(65,315)*env(.33,.16)+delay(boom(55)*2.2+swipe(1.34),.29)+sum(delay(metal(f,.24)*.26,.34+i*.05) for i,f in enumerate([660,990,1320,1660])),1.37,.66,.18)
save('pet',swipe(.62)*.45+delay(metal(1540,.12)*.48,.067),.48,.42)
