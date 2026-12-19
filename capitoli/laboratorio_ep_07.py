"""Financial Markets & Risk Academy | Capitolo 7 | Entropy Pooling
Python 3 con numpy, scipy e plotly. Eseguire i blocchi in ordine.
Estensione simulata S1 e TLT-BIL, separata dai laboratori M1-M4.
"""

# %% View di probabilità
import numpy as np
x = np.array([-.04,-.01,.01,.03])
prior = np.array([.10,.20,.40,.30])
bad = x<0
target = .45
p_bad = prior[bad].sum()
post = prior*np.where(bad,target/p_bad,(1-target)/(1-p_bad))
assert np.isclose(post.sum(),1) and np.isclose(post[bad].sum(),target)
print(100*post,100*prior@x,100*post@x,post@np.log(post/prior))

# %% Fattibilità
import numpy as np
from scipy.optimize import linprog
F = np.array([[0,0,0],[1,0,0],[0,1,0],[1,1,1]],float)
def feasible(joint):
    result = linprog(np.zeros(4),A_eq=np.vstack([np.ones(4),F.T]),
        b_eq=[1,.2,.1,joint],bounds=(0,None),method='highs')
    return result.success
assert not feasible(.15) and feasible(.08)
print("Intersezione ammissibile",.08)

# %% Supporto e proiezione congiunta
import numpy as np
names = "BIL DBC EEM EFA GLD HYG IEF IWM QQQ SHY SPY TLT VNQ XLE XLF".split()
mu = np.array([0.043291004,0.12350368,0.147091188,0.144651098,0.216395537,0.068277196,0.038754083,0.15368164,0.180316154,0.039511362,0.16692836,0.022982173,0.10358962,0.175557669,0.179859658])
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
from scipy.special import logsumexp
from scipy.optimize import minimize, linprog
from scipy import sparse
import plotly.graph_objects as go
eq = np.isin(names,"EEM EFA IWM QQQ SPY XLE XLF".split()).astype(float)
N = 4096
def scenarios(seed):
    rng = np.random.default_rng(seed)
    Z = rng.normal(size=(N,15))/np.sqrt(rng.chisquare(6,(N,1))/6)
    Z -= Z.mean(0)
    L = np.linalg.cholesky(Z.T@Z/N)
    X = np.linalg.solve(L,Z.T).T@np.linalg.cholesky(S/252).T+mu/252
    assert np.allclose(252*np.cov(X,rowvar=False,ddof=0),S)
    return X
X = scenarios(707)
p = np.ones(N)/N
P = np.eye(15)[[8,11]].copy()
P[1,0] = -1
b = np.array([-.06968,.07])
def project(X,b,rows=(0,1)):
    F = X@P[list(rows)].T
    b = np.asarray(b)[list(rows)]
    scale = F.std(0)
    H = (F-b/252)/scale
    lam = np.zeros(len(rows))
    for it in range(60):
        z = H@lam
        q = np.exp(z-logsumexp(z))
        g = q@H
        if max(abs(g))<1e-12:
            break
        C = H-g
        step = np.linalg.solve((C.T*q)@C,g)
        lam -= step
    assert np.isclose(q.sum(),1) and min(q)>0
    assert np.max(abs(252*q@F-b))<1e-9
    return q
q = project(X,b)
def moments(X,q):
    u = q@X
    C = X-u
    return 252*u,252*(C.T*q)@C
def diagnostics(q):
    return q@np.log(N*q),1/(q@q),N*q.max()
print("Prior, posterior",P@mu,P@moments(X,q)[0])
print("KL, ESS, max q/p",diagnostics(q))
for h in [p,q]:
    print("P(QQQ<0), P(TLT>BIL)",h@(X[:,8]<0),h@(X[:,11]>X[:,0]))
for subset in [[0],[1]]:
    print("Medie annue",P@moments(X,project(X,b,subset))[0])
fig = go.Figure()
bins = np.linspace(-6,6,61)
for label,h in [('Prior',p),('Due view',q)]:
    z = 100*X[:,8]
    mass = np.histogram(z,bins=bins,weights=h)[0]
    print(label,"Massa fuori dal grafico",1-mass.sum())
    fig.add_scatter(x=(bins[1:]+bins[:-1])/2,y=100*mass,
        mode='lines',line_shape='hvh',name=label)
fig.update_layout(template='plotly_white',height=400,
    xaxis_title='QQQ giornaliero (%)',yaxis_title='Massa per classe (%)',
    legend=dict(orientation='h',y=1.16),margin=dict(l=58,t=68,r=12,b=60))
fig.show()

# %% Allocatori
cons = [dict(type='eq',fun=lambda w:w.sum()-1,jac=lambda w:np.ones(15)),
        dict(type='ineq',fun=lambda w:.5-eq@w,jac=lambda w:-eq)]
def check(w):
    assert abs(w.sum()-1)<1e-8 and w@eq<=.50000001
    assert w.max()<=.10000001 and w.min()>=-1e-8
def allocate(data,risk_only=False):
    m,V = data
    u = np.zeros(15) if risk_only else m
    opt = minimize(lambda w:100*(1.5*w@V@w-u@w),np.ones(15)/15,
        jac=lambda w:100*(3*V@w-u),method="SLSQP",
        constraints=cons,bounds=[(0,.1)]*15,options=dict(ftol=1e-12))
    assert opt.success
    w = opt.x
    check(w)
    grad = 3*V@w-u
    idx = []
    for i in np.argsort(grad):
        if not eq[i] or sum(eq[idx])<5:
            idx.append(i)
        if len(idx)==10:
            break
    assert grad@w-.1*grad[idx].sum()<1e-7
    return w
def min_es(X,q):
    # Variabili w, t, u. Le ultime N disuguaglianze sono -Xw-t-u <= 0.
    n = len(q)
    D = sparse.hstack([-X,-np.ones((n,1)),-sparse.eye(n)])
    A = sparse.vstack([np.r_[eq,np.zeros(n+1)][None,:],D])
    fit = linprog(np.r_[np.zeros(15),1,q/.01],A_ub=A,b_ub=np.r_[.5,np.zeros(n)],
        A_eq=np.r_[np.ones(15),np.zeros(n+1)][None,:],b_eq=[1],
        bounds=[(0,.1)]*15+[(None,None)]+[(0,None)]*n,method="highs")
    assert fit.success
    w = fit.x[:15]
    check(w)
    assert abs(es(X,q,w)-fit.fun)<1e-7
    return w
def es(X,q,w):
    loss = -X@w
    k = np.argsort(-loss)
    mass = np.diff(np.minimum(.01,np.r_[0,np.cumsum(q[k])]))
    return mass@loss[k]/.01
base,full = moments(X,p),moments(X,q)
w0,w1 = allocate(base),allocate(full)
gmv,tail = allocate(full,True),min_es(X,q)
print("MinES, verifica diretta",es(X,q,tail))

# %% Minimax regret
def utility(w,data):
    m,V = data
    return w@m-1.5*w@V@w
def hedge(X):
    laws = [moments(X,p),moments(X,project(X,b,[0])),
            moments(X,project(X,b,[1])),moments(X,project(X,b))]
    best = [utility(allocate(d),d) for d in laws]
    def regret(w):
        return np.array([v-utility(w,d) for d,v in zip(laws,best)])
    cs = [dict(type='eq',fun=lambda z:z[:15].sum()-1),
          dict(type='ineq',fun=lambda z:.5-eq@z[:15]),
          dict(type='ineq',fun=lambda z:z[-1]-100*regret(z[:15]),
               jac=lambda z:np.array([np.r_[100*(m-3*V@z[:15]),1] for m,V in laws]))]
    fit = minimize(lambda z:z[-1],np.r_[np.ones(15)/15,20.],
        constraints=cs,bounds=[(0,.1)]*15+[(0,None)],method='SLSQP',
        options=dict(ftol=1e-10,maxiter=500))
    assert fit.success,fit.message
    w = fit.x[:15]
    check(w)
    assert abs(fit.fun-100*regret(w).max())<1e-7
    # Minorante del massimo rimpianto tramite i piani tangenti in w
    J = np.array([3*V@w-m for m,V in laws])
    A = np.vstack([np.column_stack([J,-np.ones(4)]),np.r_[eq,0]])
    cert = linprog(np.r_[np.zeros(15),1],A_ub=A,
        b_ub=np.r_[J@w-regret(w),.5],A_eq=[np.r_[np.ones(15),0]],
        b_eq=[1],bounds=[(0,.1)]*15+[(None,None)],method="highs")
    assert cert.success and abs(regret(w).max()-cert.fun)<1e-7
    return w,regret
wr,regret = hedge(X)
for w in [w0,w1,gmv,tail,wr]:
    print((100*w).round(3))
    print("media, vol, ES, rotazione, regret pb",100*w@full[0],
          100*np.sqrt(w@full[1]@w),100*es(X,q,w),50*abs(w-w0).sum(),
          np.round(10000*regret(w),3))
fig = go.Figure()
for label,w in [('Due view',w1),('MinES',tail),('Robusto',wr)]:
    fig.add_bar(y=names,x=100*(w-w0),orientation='h',name=label)
fig.update_layout(template='plotly_white',barmode='group',height=590,
    xaxis_title='Differenza dal portafoglio iniziale (pp)',
    yaxis=dict(autorange='reversed',dtick=1),
    legend=dict(orientation='h',y=1.13),margin=dict(l=54,r=14,t=82,b=55))
fig.show()

# %% Costo informativo
s1 = np.linspace(-12,24,31)
spread = np.linspace(-6,12,25)
cost = np.empty((len(spread),len(s1)))
rotation = np.empty_like(cost)
for i,y in enumerate(spread):
    for j,x in enumerate(s1):
        probs = project(X,np.array([x,y])/100)
        w = allocate(moments(X,probs))
        cost[i,j] = 1000*diagnostics(probs)[0]
        rotation[i,j] = 50*abs(w-w0).sum()
print(cost.min(),cost.max(),rotation.min(),rotation.max())
def surface(z,label,step):
    fig = go.Figure(go.Surface(x=s1,y=spread,z=z,colorscale='Viridis',
        showscale=False,contours_z=dict(show=True,start=0,end=z.max(),size=step,
                                       color='white',project_z=True)))
    fig.update_layout(height=480,margin=dict(l=0,t=0,b=0,r=0),
        scene=dict(xaxis_title='QQQ (%)',yaxis_title='TLT − BIL (pp)',
                   zaxis_title=label,camera_eye=dict(x=1.6,y=-1.65,z=1.25)))
    return fig
fig = surface(cost,'KL × 1000',.5)
fig.show()

# %% Rotazione
fig = surface(rotation,'Rotazione (%)',5)
fig.show()

# %% Fiducia
for c in [0,.25,.5,.75,1]:
    qc = (1-c)*p+c*q
    w = allocate(moments(X,qc))
    print(c,100*P@moments(X,qc)[0],100*w[8],100*w[11],50*abs(w-w0).sum(),50*abs(w-(1-c)*w0-c*w1).sum())

# %% Sensibilità ai supporti
for seed in [707,708,709,710,711]:
    Y = scenarios(seed)
    qy = project(Y,b)
    wy = min_es(Y,qy)
    print(seed,50*abs(tail-wy).sum(),100*es(Y,qy,tail),100*es(Y,qy,wy))
