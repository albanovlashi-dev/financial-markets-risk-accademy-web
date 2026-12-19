"""Financial Markets & Risk Academy | 9. Python 3 con numpy, scipy, plotly.
Eseguire dall'inizio. Nessun download necessario. Percentuali in punti
percentuali, pesi in frazioni. TRAIN 756, matrice della tavola a 4 decimali.
"""
# %% 1
import numpy as np
from scipy.optimize import minimize
from scipy.stats import chi2, f, norm
import plotly.graph_objects as go
from plotly.subplots import make_subplots

names = ['SPY','SHY','IEF','EEM','EFA']
S = np.array([[228.8189,.8715,7.6656,187.9061,173.9127],
              [.8715,2.8404,9.53,4.8169,5.6783],
              [7.6656,9.53,44.1251,19.7593,25.0689],
              [187.9061,4.8169,19.7593,322.9775,222.4422],
              [173.9127,5.6783,25.0689,222.4422,229.9492]])
# Medie implicite nelle 303 combinazioni Raw del capitolo
mu = np.array([21.93898898,3.75539725,2.14622253,21.42497892,16.00724438])
n = len(mu)
one = np.ones(n)
b = one/n
rf = 4.
target = 12.
assert np.allclose(S,S.T)
np.linalg.cholesky(S)
def vol(w, V=S):
    return np.sqrt(w@V@w)
def summary(w):
    return np.r_[100*w, mu@w, vol(w),100*abs(w).sum()]
print('EW',summary(b))
# %% 2
def gmv(V):
    u = np.linalg.solve(V,one)
    return u/u.sum()
g = gmv(S)
print('GMV',summary(g),'Sw',S@g)
d = np.eye(n)[0]-np.eye(n)[1]
for w in [b,g]:
    print('slope, curvature',d@S@w,d@S@d)
    h = -(d@S@w)/(d@S@d)
    print('step',h,vol(w+h*d))
# %% 3
def risk_map(w):
    m = S@w
    return w*m/vol(w)
def jac(w):
    m = S@w
    v = vol(w)
    return (np.diag(m)+w[:,None]*S)/v-np.outer(w*m,m)/v**3
J = jac(b)
eps = 1e-5
fd = (risk_map(b+eps*d)-risk_map(b-eps*d))/(2*eps)
assert np.allclose(fd,J@d,atol=1e-7)
assert np.allclose(one@J,S@b/vol(b))
actual = risk_map(b+.05*d)-risk_map(b)
print('RC, previsione, variazione',np.c_[risk_map(b),.05*J@d,actual])
fig = go.Figure()
for label,v in [('Primo ordine',.05*J@d),('Esatta',actual)]:
    fig.add_bar(name=label,x=names,y=v)
fig.update_layout(template='plotly_white',barmode='group',height=365,
    yaxis_title='Variazione del contributo (pp annui)',
    legend_orientation='h',margin=dict(l=65,t=20,b=40,r=12))
fig.show()
# %% 4
# B trasferisce capitale da SHY a SPY e IEF
B = np.eye(n)[:,[0,2]]-np.eye(n)[:,[1]]
K = B.T@S@B
z = -np.linalg.solve(K,B.T@S@b)
w2 = b+B@z
print('K',K,'z',z,'pesi',summary(w2))
axis = np.linspace(-19,19,39)
X,Y = np.meshgrid(axis,axis)
W = b+np.stack([X,Y],axis=-1)@B.T/100
V = np.einsum('...i,ij,...j->...',W,S,W)/2
V[W.min(axis=2)<-1e-12] = np.nan

def landscape(Z,label,step):
    fig = go.Figure(go.Surface(x=axis,y=axis,z=Z,colorscale='Viridis',
        showscale=False,contours_z=dict(show=True,start=0,end=np.nanmax(Z),
        size=step,color='white',project_z=True)))
    fig.add_scatter3d(x=[0],y=[0],z=[Z[19,19]],mode='markers',
                      marker=dict(color='orangered',size=5))
    fig.update_layout(height=490,margin=dict(t=0,b=0,l=0,r=0),
        scene=dict(xaxis_title='Δ SPY (pp)',yaxis_title='Δ IEF (pp)',
        zaxis_title=label,camera_eye=dict(x=1.5,y=-1.65,z=1.15)))
    return fig
fig = landscape(V,'Varianza / 2 (pp²)',5)
fig.show()
# %% 5
N = 756
scale = (1+1/N)*(N-1)*n/(N-n)
c = scale*f.ppf(.99,n,N-n)
Sd = S/252
shock = -np.sqrt(c)*Sd@b/vol(b,Sd)
print('soglie',chi2.ppf(.99,n),c,'shock',shock,b@shock)
assert np.isclose(shock@np.linalg.solve(Sd,shock),c)
# Probabilità marginale sotto normale a parametri fissati,
# valutata allo stesso raggio della regione predittiva
print('probabilità marginale',norm.cdf(-np.sqrt(c)))
x = np.linspace(.001,24,500)
fig = make_subplots(rows=1,cols=2,column_widths=[.52,.48],
                    subplot_titles=['Densità di D²','Coda destra (log)'])
for label,rv in [('χ², parametri noti',chi2(n)),
                 ('F scalata, stima',f(n,N-n,scale=scale))]:
    for j,u in enumerate([x,x[x>8]],1):
        fig.add_scatter(x=u,y=rv.pdf(u) if j==1 else rv.sf(u),mode='lines',
            name=label,legendgroup=label,showlegend=j==1,
            line_color='#126589' if label.startswith('χ') else '#cb5a2a',
            row=1,col=j)
fig.update_yaxes(type='log',row=1,col=2)
fig.add_vline(x=c,line_dash='dot')
fig.update_layout(template='plotly_white',height=380,legend_orientation='h',
                  margin=dict(l=44,r=10,t=50,b=40))
fig.show()
# %% 6
F = np.column_stack([one,mu])
U = np.linalg.solve(S,F)
G = F.T@U
H = np.linalg.solve(G,U.T).T
assert np.allclose(F.T@H,np.eye(2))
a,h = H.T
free = g+(target-mu@g)*h
assert np.allclose(free,a+target*h)
q = np.linalg.solve(S,mu-rf*one)
print('q',q,q.sum(),'caract.',H,'libre',summary(free))
if q.sum()>0:
    print('tangence',summary(q/q.sum()))
def opt(V,r,cap=.35):
    res = minimize(lambda w:w@V@w/2,b,jac=lambda w:V@w,
        bounds=[(0,cap)]*n,method='SLSQP',
        constraints=dict(type='eq',fun=lambda w:F.T@w-[1,r],
                         jac=lambda w:F.T),
        options=dict(ftol=1e-11,maxiter=500))
    if not res.success: raise ValueError(res.message)
    w = res.x
    assert np.allclose(F.T@w,[1,r],atol=1e-8,rtol=0)
    assert w.min()>=-1e-8 and w.max()<=cap+1e-8
    return w
w = opt(S,target)
print('cap',summary(w),'RC',risk_map(w))
inside = (w>1e-6)&(w<.35-1e-6)
coef = np.linalg.lstsq(F[inside],(S@w)[inside],rcond=None)[0]
red = S@w-F@coef
print('moltiplicatori',coef,red)
assert max(abs(red[inside]))<1e-4
assert np.all(red[w<1e-6]>=-1e-4) and np.all(red[w>.35-1e-6]<=1e-4)
# %% 7
D = np.diag(np.diag(S))
for alpha in [0,.1,.25,.5,1]:
    C = (1-alpha)*S+alpha*D
    v = opt(C,target)
    print(alpha,np.linalg.cond(C),summary(v),vol(v,C),50*abs(v-w).sum())
# TE della famiglia di spostamenti, misurata con Raw
T = np.sqrt(np.maximum(0,np.einsum('...i,ij,...j->...',W-b,S,W-b)))
T[np.isnan(V)] = np.nan
fig = landscape(T,'TE da EW (pp)',.5)
fig.show()
# %% 8
for r in [10,11,12,13,14,15,16]:
    v = opt(S,r)
    print(r,summary(v),50*abs(v-w).sum())
print('USD',100000*(w-b))
print('verifica',vol(w)**2-vol(free)**2,vol(w-free)**2)
assert np.isclose(vol(w)**2-vol(free)**2,vol(w-free)**2)

# %% Replica facoltativa delle medie a partire da lab9/figure.js
def recover_means(path):
    """Passare il percorso locale del file figure.js della pagina."""
    import json
    from pathlib import Path
    line = Path(path).read_text(encoding="utf-8").splitlines()[0]
    views = json.loads(line.split("=",1)[1].rstrip(";"))["frontnative"]
    rows = []
    for label, series, *_ in views:
        if "pesi Raw" not in label:
            continue
        by_name = {s["name"]:s for s in series}
        for i,r in enumerate(series[0]["x"]):
            rows.append([by_name[t]["y"][i]/100 for t in names]+[r])
    A = np.array(rows)
    W,y = A[:,:-1],A[:,-1]
    m,_,rank,_ = np.linalg.lstsq(W,y,rcond=None)
    assert rank == 5 and len(y)==303 and np.max(abs(W@m-y))<1e-10
    assert np.allclose(m,mu,rtol=0,atol=1e-8)
    return m
