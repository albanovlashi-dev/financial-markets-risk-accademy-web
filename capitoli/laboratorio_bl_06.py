"""Financial Markets & Risk Academy | Capitolo 6 | Black–Litterman
Python 3 con numpy, scipy e plotly. Eseguire i blocchi in ordine.
I dati aggregati sono arrotondati. Le tre view sono scenari didattici.
"""

# %% Media latente e spread realizzato
import numpy as np
from scipy.stats import norm
import plotly.graph_objects as go
x = np.linspace(-50,60,661)
fig = go.Figure()
for label,s in [('Media latente',2.394286),('Spread realizzato',15.558141)]:
    law = norm(loc=5.093689,scale=s)
    print(label,law.sf(0),law.sf(8))
    fig.add_scatter(x=x,y=law.pdf(x),mode='lines',
                    name=label,line=dict(width=3))
fig.add_vline(x=0,line_dash='dash',line_color='gray')
fig.add_vline(x=8,line_dash='dot',line_color='darkorange')
fig.update_layout(template='plotly_white',height=400,
    xaxis_title='EEM meno paniere USA (pp)',
    yaxis_title='Densità per punto percentuale',
    legend=dict(orientation='h',y=1.19),margin=dict(l=62,r=12,t=70,b=55))
fig.show()

# %% Shock di curva
import numpy as np
b,D,C,q = -.01,15.,260.,.07
roots = np.roots([.5*C,-D,b-q])
dy = roots[np.argmin(abs(roots))]
assert np.isclose(b-D*dy+.5*C*dy**2,q)
print("Spostamento locale in punti base",round(10000*dy,2))
for bp in [-75,-50,0,50]:
    y = bp/10000
    print(bp,round(100*(b-D*y+.5*C*y*y),3))

# %% Prior, posterior, vincoli e ottimizzazione
import numpy as np
names = "BIL DBC EEM EFA GLD HYG IEF IWM QQQ SHY SPY TLT VNQ XLE XLF".split()
sd = np.array([0.002258527,0.173223386,0.207806646,0.154585237,0.221071883,0.047927685,0.060573901,0.210331415,0.212988688,0.016140685,0.156454481,0.125283326,0.161242558,0.221239883,0.163099788])
corr = np.array([
    [1,-0.038297,-0.041098,-0.045848,0.024923,0.001002,0.011981,-0.042471,-0.050775,0.116354,-0.038115,-0.014797,0.064572,-0.001829,-0.031417],
    [-0.038297,1,0.082644,0.01364,0.261159,0.022241,-0.228963,0.045286,0.08993,-0.201914,0.080799,-0.201411,-0.040369,0.627326,-0.029293],
    [-0.041098,0.082644,1,0.781903,0.41515,0.576759,0.119278,0.630695,0.743814,0.128571,0.69817,0.12807,0.308661,0.137445,0.346468],
    [-0.045848,0.01364,0.781903,1,0.407609,0.719129,0.231272,0.717234,0.696824,0.21403,0.763902,0.237581,0.55247,0.202581,0.580714],
    [0.024923,0.261159,0.41515,0.407609,1,0.261236,0.202847,0.236935,0.219945,0.254312,0.215574,0.129304,0.185712,0.023353,0.090229],
    [0.001002,0.022241,0.576759,0.719129,0.261236,1,0.465654,0.751922,0.656422,0.42363,0.751753,0.466906,0.644347,0.245479,0.600983],
    [0.011981,-0.228963,0.119278,0.231272,0.202847,0.465654,1,0.142152,-0.006457,0.861174,0.040353,0.92158,0.388785,-0.177625,0.031919],
    [-0.042471,0.045286,0.630695,0.717234,0.236935,0.751922,0.142152,1,0.729353,0.115533,0.813659,0.182347,0.609744,0.32423,0.704774],
    [-0.050775,0.08993,0.743814,0.696824,0.219945,0.656422,-0.006457,0.729353,1,-0.02041,0.947156,0.048924,0.316076,0.188727,0.519789],
    [0.116354,-0.201914,0.128571,0.21403,0.254312,0.42363,0.861174,0.115533,-0.02041,1,0.018592,0.660774,0.342874,-0.164439,0.001552],
    [-0.038115,0.080799,0.69817,0.763902,0.215574,0.751753,0.040353,0.813659,0.947156,0.018592,1,0.105021,0.500556,0.305268,0.71251],
    [-0.014797,-0.201411,0.12807,0.237581,0.129304,0.466906,0.92158,0.182347,0.048924,0.660774,0.105021,1,0.402883,-0.118476,0.081701],
    [0.064572,-0.040369,0.308661,0.55247,0.185712,0.644347,0.388785,0.609744,0.316076,0.342874,0.500556,0.402883,1,0.244182,0.58357],
    [-0.001829,0.627326,0.137445,0.202581,0.023353,0.245479,-0.177625,0.32423,0.188727,-0.164439,0.305268,-0.118476,0.244182,1,0.338778],
    [-0.031417,-0.029293,0.346468,0.580714,0.090229,0.600983,0.031919,0.704774,0.519789,0.001552,0.71251,0.081701,0.58357,0.338778,1]])
S = corr * np.outer(sd, sd)
from scipy.optimize import minimize
B = S*(755/756)
S = (1-.03125)*B+.03125*np.eye(15)*np.trace(B)/15
policy = np.array([5,3,8,12,7,10,10,4,5,5,12,10,3,3,3])/100
eq = np.isin(names,"EEM EFA IWM QQQ SPY XLE XLF".split()).astype(float)
Pi = 3*S@policy
A = .05*S
P = np.zeros((3,15))
P[0,2] = 1
P[0,[7,8,10,12,13,14]] = -np.array([4,5,12,3,3,3])/30
P[1,[11,0]] = [1,-1]
P[2,4] = 1
Q = np.array([.08,.07,.18])-.04*P.sum(1)
G = P@A@P.T
def update(q=Q,c=.5):
    omega = np.diag(np.diag(G)*np.array([1.,1.,(1-c)/c]))
    K = np.linalg.solve(G+omega,P@A).T
    return Pi+K@(q-P@Pi), A-K@P@A, K, omega
m,M,K,O = update()
assert np.linalg.eigvalsh(M).min()>0
assert np.allclose(P@Pi+[0,0,.04],[.00952,.01249,.06935],atol=.00002)
def solve(p,r=0,R=K@np.linalg.cholesky(O),anchor=policy):
    def objective(w):
        v = (w-anchor)@R
        norm = np.linalg.norm(v)
        penalty = R@v/norm if norm>1e-14 else np.zeros(15)
        return 100*(1.5*w@S@w-p@w+r*norm),100*(3*S@w-p+r*penalty)
    res = minimize(objective,np.ones(15)/15,jac=True,method="SLSQP",
        bounds=[(0,.1)]*15,options=dict(ftol=1e-12,maxiter=500),
        constraints=[dict(type="eq",fun=lambda w:w.sum()-1,jac=lambda w:np.ones(15)),
                     dict(type="ineq",fun=lambda w:.5-eq@w,jac=lambda w:-eq)])
    w = res.x
    assert res.success and abs(w.sum()-1)<1e-8 and eq@w<=.50000001
    assert min(w)>=-1e-9 and max(w)<=.10000001
    # Minimo lineare del gradiente con cap 10% e massimo 5 azionari al 10%.
    grad = objective(w)[1]/100
    pick = []
    for i in np.argsort(grad):
        if not eq[i] or sum(eq[pick])<5:
            pick.append(i)
        if len(pick)==10:
            break
    gap = grad@w-.1*grad[pick].sum()
    assert gap<1e-7
    return w
w0 = solve(Pi)
w1 = solve(m)
def robust(r):
    return solve(m,r,anchor=w0)
wr = robust(1)
print("Prior e posterior sulle view, in punti percentuali")
print(100*np.column_stack([P@Pi,P@m]) + np.array([[0],[0],[4]]))
print("Contributi alla revisione di GLD",100*K[4]*(Q-P@Pi))
assert np.isclose(m[4]+.04,.13442,atol=.00002)

# %% Confronto degli allocatori
def sharpe(p):
    # y = w/(p @ w), per premio positivo
    from scipy.optimize import LinearConstraint
    C = np.vstack([np.eye(15)-.1,eq-.5])
    fit = minimize(lambda y: .5*y@S@y, w0/(w0@p),
        jac=lambda y:S@y, bounds=[(0,None)]*15, method="SLSQP",
        constraints=[LinearConstraint(p,1,1),LinearConstraint(C,-np.inf,0)],
        options=dict(ftol=1e-12,maxiter=500))
    assert fit.success
    return fit.x/fit.x.sum()
gmv = solve(np.zeros(15))
tangent = sharpe(m)
for w in [gmv,w0,w1,tangent,wr]:
    assert np.isclose(w.sum(),1) and w.min()>=-1e-8
    assert max(w)<=.10000001 and w@eq<=.50000001
    print("Pesi (%)",np.round(100*w,4))
    print("Media, volatilità, rotazione (%)",
          100*(.04+m@w),100*np.sqrt(w@S@w),50*abs(w-w0).sum())
import plotly.graph_objects as go
fig = go.Figure()
for label,w in [('Utilità BL',w1),('Sharpe BL',tangent),('BL robusto',wr)]:
    fig.add_bar(y=names,x=100*(w-w0),orientation='h',name=label)
fig.update_layout(template='plotly_white',barmode='group',height=610,
    xaxis_title='Differenza dal prior vincolato (pp)',
    yaxis=dict(autorange='reversed',dtick=1),legend=dict(orientation='h',y=1.12),
    margin=dict(l=58,t=80,r=15,b=55))
fig.show()

# %% Esclusione di una view
for i,label in enumerate(['Equity','Bond','Gold']):
    keep = np.arange(3)!=i
    D = P[keep]
    noise = O[np.ix_(keep,keep)]
    p = Pi+A@D.T@np.linalg.solve(D@A@D.T+noise,Q[keep]-D@Pi)
    w = solve(p)
    print(label,100*(.04+p[4]),100*w[4],50*abs(w-w1).sum())
    print("Effetto inclusione (pp)",np.round(100*(w1-w),3))

# %% Stress sulla media
import plotly.graph_objects as go
targets = np.linspace(-.04,.24,29)
confidence = np.linspace(.05,.95,19)
post = np.empty((len(confidence),len(targets)))
weight = np.empty_like(post)
for i,c in enumerate(confidence):
    for j,t in enumerate(targets):
        p = update(np.array([.08,.07,t-.04]),c)[0]
        post[i,j] = 100*(p[4]+.04)
        weight[i,j] = 100*solve(p)[4]
assert np.isclose(post[9,22],13.442,atol=.002)
assert np.isclose(weight[9,22],10)
def surface(z,label,step):
    fig = go.Figure(go.Surface(x=100*targets,y=100*confidence,z=z,
        colorscale='Viridis',showscale=False,
        contours_z=dict(show=True,start=0,end=24,size=step,
                        color='white',project_z=True)))
    fig.add_scatter3d(x=[18],y=[50],z=[z[9,22]],mode='markers',
                      marker=dict(color='orangered',size=5))
    fig.update_layout(height=480,margin=dict(l=0,t=0,b=0,r=0),
        scene=dict(xaxis_title='Target GLD (%)',yaxis_title='Fiducia (%)',
                   zaxis_title=label,camera_eye=dict(x=1.6,y=-1.65,z=1.25)))
    return fig
fig = surface(post,'Media GLD (%)',2)
fig.show()

# %% Stress sul peso
fig = surface(weight,'Peso GLD (%)',1)
fig.show()

# %% Robustezza
R = K@np.linalg.cholesky(O)
for radius in [0,.5,1,1.5,2]:
    w = robust(radius)
    a = w-w0
    v = a@R
    sensitivity = np.linalg.norm(v)
    u = -radius*v/sensitivity if sensitivity>0 else np.zeros(3)
    gain = a@m-1.5*a@S@(w+w0)
    worst = gain-radius*sensitivity
    assert np.isclose(gain+v@u,worst)
    print(radius,100*np.sqrt(a@S@a),10000*gain,10000*sensitivity,
          10000*(gain-sensitivity),10000*worst)

# %% Validazione temporale
import numpy as np
def score_maturato(scadenze,oggi,realizzati,previsioni,varianze):
    # Una riga per origine e una colonna per modello.
    ok = np.asarray(scadenze)<oggi
    if not ok.any():
        raise ValueError("Nessuna previsione maturata")
    y = np.asarray(realizzati)[ok,None]
    mu,v = np.asarray(previsioni)[ok],np.asarray(varianze)[ok]
    assert mu.ndim==2 and mu.shape==v.shape and np.all(v>0)
    assert np.isfinite(y).all() and np.isfinite(mu).all() and np.isfinite(v).all()
    return .5*(np.log(2*np.pi*v)+(y-mu)**2/v).mean(axis=0)
# Esempio sintetico. La terza osservazione non è ancora disponibile.
pred = np.array([[.01,.03],[.01,.02],[.01,.04]])
var = np.full_like(pred,.15**2)
s1 = score_maturato([252,273,294],280,[.04,-.01,np.nan],pred,var)
s2 = score_maturato([252,273,294],280,[.04,-.01,99.],pred,var)
assert np.allclose(s1,s2)
print(s1)
