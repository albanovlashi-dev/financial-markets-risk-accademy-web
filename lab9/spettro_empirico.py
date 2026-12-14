"""Uso: python spettro_empirico.py rendimenti.csv cartella_output"""
import sys
from pathlib import Path
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from matplotlib.patches import Ellipse

path, out = sys.argv[1:]
out = Path(out)
tickers = ['SPY','SHY','IEF','EEM','EFA']
r = pd.read_csv(path,index_col=0,parse_dates=True)[tickers].sort_index()
assert r.index.is_unique
r = r.loc[:'2026-05-22'].dropna().tail(756)
assert len(r)==756 and str(r.index[-1].date())=='2026-05-22'
z = (r-r.mean())/r.std(ddof=1)
lam,v = np.linalg.eigh(z.cov())
lam,v = lam[::-1],v[:,::-1]
v *= np.sign(v[np.abs(v).argmax(axis=0),np.arange(5)])
scores=z.to_numpy()@v
assert np.allclose(np.cov(scores.T), np.diag(lam))
q=5/756
a,b=(1-np.sqrt(q))**2,(1+np.sqrt(q))**2
plt.rcParams.update({'font.family':'serif','font.serif':['cmr10'],'axes.formatter.use_mathtext':True,'svg.fonttype':'path','axes.spines.top':False,'axes.spines.right':False})
from matplotlib import font_manager
font_path=Path(__file__).parent/'fonts/lmroman10-regular.otf'
font_manager.fontManager.addfont(str(font_path))
plt.rcParams['font.serif']=[font_manager.FontProperties(fname=font_path).get_name()]
for panel in range(3):
    fig,ax=plt.subplots(figsize=(4.1,3.55),layout='constrained')
    if panel==0:
        x=np.linspace(a,b,400)
        ax.fill_between(x,np.sqrt((b-x)*(x-a))/(2*np.pi*q*x),color='#98c8cb',label='Densità MP (ipotesi nulla)')
        ax.plot(lam,np.zeros(5),'|',ms=17,mew=2,color='#9b451f',label='5 autovalori osservati')
        ax.set(xlabel='Autovalore',ylabel='Densità teorica',title='A. Distribuzione spettrale')
        ax.legend(fontsize=9)
    elif panel==1:
        ax.axhspan(a,b,color='#98c8cb',label='Banda MP')
        ax.plot(range(1,6),lam,'o-',color='#184e64')
        ax.set(xticks=range(1,6),xlabel='Rango della componente',ylabel='Autovalore',title='B. Profilo delle componenti')
        ax.legend()
    else:
        ax.scatter(scores[:,0],scores[:,-1],s=7,alpha=.32,color='#365f73')
        ax.add_patch(Ellipse((0,0),2*np.sqrt(lam[0]),2*np.sqrt(lam[-1]),fill=False,color='#aa471e',lw=2,label='Ellisse a una scala standard'))
        ax.set(xlabel='Score PC1',ylabel='Score PC5',title='C. Proiezione delle sedute',aspect='equal')
        ax.legend(fontsize=8)
    fig.savefig(out/f'pca-panel-{panel+1}.svg')
    plt.close(fig)
print(r.index[0],r.index[-1],lam)
