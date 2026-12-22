# Sintetiza os efeitos e a trilha (sem direitos de terceiros) em public/planejamento-agregado/.
import numpy as np, wave
R=44100; D="public/planejamento-agregado/"; rng=np.random.default_rng(1)
def salva(n,x,pico=.8):
    x=x/np.abs(x).max()*pico
    with wave.open(D+n+".wav","wb") as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((x*32767).astype("<i2").tobytes())
t=lambda s:np.arange(int(R*s))/R
def lp(x,a):  # passa-baixa por FFT
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(X/(1+(f/a)**4),len(x))
a=t(.14);salva("pop",np.sin(2*np.pi*(380*a+2200*a*a))*np.exp(-a*32)*np.minimum(1,a*400))
a=t(.8);salva("ding",sum(np.sin(2*np.pi*f*a)*g for f,g in((880,1),(1320,.5),(1760,.3)))*np.exp(-a*6)*np.minimum(1,a*300))
a=t(.6);salva("impacto",np.sin(2*np.pi*(60*a+18*(1-np.exp(-a*14))))*np.exp(-a*7)+lp(rng.normal(size=len(a)),1500)*np.exp(-a*40)*.5)
a=t(.45);salva("whoosh",lp(rng.normal(size=len(a)),1800)*np.sin(np.pi*a/.45)**2,.6)
a=t(.09);salva("tique",np.sin(2*np.pi*1100*a)*np.exp(-a*60)*np.minimum(1,a*800))
a=t(.35);salva("erro",(np.sin(2*np.pi*196*a)+.4*np.sin(2*np.pi*392*a))*np.where(a<.15,1,np.where(a<.18,0,1))*np.exp(-a*5)*np.minimum(1,a*200),.6)
x=np.zeros(int(R*1.6))
for i,f in enumerate((523,659,784,1047)):
    a=t(1);s=int(i*.11*R);x[s:s+len(a)]+=np.sin(2*np.pi*f*a)*np.exp(-a*4)*np.minimum(1,a*200)
salva("vitoria",x)
# trilha: 8 compassos a 96 bpm, F G Em Am
b=60/96;N=int(R*b*32);m=np.zeros(N)
def nota(s,f,d,g,k=3):
    a=t(d);y=(np.sin(2*np.pi*f*a)+.25*np.sin(4*np.pi*f*a))*np.exp(-a*k)*np.minimum(1,a*150)*g
    m[(int(s*R)+np.arange(len(a)))%N]+=y
mid=lambda n:440*2**((n-69)/12)
AC=[(41,[57,60,64,67]),(43,[59,62,67,71]),(40,[55,59,62,67]),(45,[57,60,64,67])]*2
for c,(bx,ac) in enumerate(AC):
    s=c*4*b
    for o in (0,1.5,2.5): [nota(s+o*b,mid(n),1.6,.11) for n in ac]
    for o in (0,1.5,2,3.5): nota(s+o*b,mid(bx),.6,.4,4)
    for j in range(8): nota(s+j*b/2,mid(ac[[0,2,1,3,2,3,1,2][j]]+12),.5,.07,7)
    for o in (0,2):
        a=t(.25);m[(int((s+o*b)*R)+np.arange(len(a)))%N]+=np.sin(2*np.pi*(50*a+4*(1-np.exp(-a*30))))*np.exp(-a*14)*.6
    for j in range(8):
        a=t(.05);h=rng.normal(size=len(a));m[(int((s+(j+.5*(j%2)*.15)*b/2)*R)+np.arange(len(a)))%N]+=(h-lp(h,6000))*np.exp(-a*90)*.07
salva("musica",m,.7)
