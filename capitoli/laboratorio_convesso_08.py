"""Financial Markets & Risk Academy | Capitolo 8 | Laboratorio di ottimizzazione
Eseguire in ordine con Python 3, numpy, scipy e plotly.
Covarianza e beta del §8.7. Deriva e simulazione sono esempi didattici.
"""

# %% Contrazione del beta
import numpy as np
beta_xle = .4243
se_xle = (.7276-.1209)/3.92
for key,a,d in [('OLS',0,0),('Ridge',0,.10),('Lasso',.05,0),
                ('Elastic Net',.025,.05),('Bayes',0,(se_xle/.25)**2)]:
    estimate = np.sign(beta_xle)*max(abs(beta_xle)-a,0)/(1+d)
    print(key,round(estimate,5),round(100*(.04+.127525*estimate),4))

# %% Programma quadratico
import numpy as np
from scipy.optimize import minimize, linprog
import plotly.graph_objects as go
names = "BIL DBC EEM EFA GLD HYG IEF IWM QQQ SHY SPY TLT VNQ XLE XLF".split()
beta = np.array([-0.0005,0.0826,0.9506,0.7701,0.3188,0.2326,0.0156,1.1179,1.3154,0.0022,1.0154,0.0814,0.524,0.4243,0.7553])
C = np.array([[5.10073873714721e-06, -1.4984327444055864e-05, -1.9298007364437667e-05, -1.602096988248446e-05, 1.2442597692592351e-05, 1.0906647234376559e-07, 1.6359616548151372e-06, -2.017087092829355e-05, -2.4422614221109044e-05, 4.241275893277256e-06, -1.3466469332478134e-05, -4.196650508030333e-06, 2.3501161899250124e-05, -8.950559875112546e-07, -1.1566003069897717e-05],
[-1.4984327444055864e-05, 0.03000634007491864, 0.0029749199801544102, 0.00036525376782128155, 0.010001019582834772, 0.0001846574968961655, -0.0024024502978064162, 0.0016499474425699882, 0.003317927185356137, -0.000564518345520288, 0.0021897969485737156, -0.004370993985083229, -0.0011275231435171364, 0.024041591563167066, -0.0008276031415378538],
[-1.9298007364437667e-05, 0.0029749199801544102, 0.043183598740859745, 0.025117738576569345, 0.019072077157048756, 0.005744304693228282, 0.0015014065284742611, 0.027566572840611554, 0.03292154596440467, 0.0004312430099804605, 0.022699114680823067, 0.003334305057686394, 0.010342381089397099, 0.006319037599625623, 0.011742902756698457],
[-1.602096988248446e-05, 0.00036525376782128155, 0.025117738576569345, 0.023896599445054893, 0.013929801384814202, 0.005327939508934835, 0.002165569766752119, 0.023320231839116818, 0.022942831017239103, 0.0005340143733843032, 0.018475403141656223, 0.0046012757021326655, 0.0137707185966833, 0.0069283621748419235, 0.014641442733174859],
[1.2442597692592351e-05, 0.010001019582834772, 0.019072077157048756, 0.013929801384814202, 0.04887277729752957, 0.0027679380601239715, 0.002716330083070922, 0.011017081317978118, 0.010356286907250049, 0.0009074425904024753, 0.007456222255356332, 0.0035813015011707285, 0.006619900155445983, 0.0011421896830378644, 0.0032533733564928152],
[1.0906647234376559e-07, 0.0001846574968961655, 0.005744304693228282, 0.005327939508934835, 0.0027679380601239715, 0.0022970553079617135, 0.0013518631370850003, 0.007579862852443058, 0.006700758121204668, 0.00032771198990758473, 0.005636998605227377, 0.002803558107474983, 0.004979468103244064, 0.002602963422000952, 0.0046978568722502246],
[1.6359616548151372e-06, -0.0024024502978064162, 0.0015014065284742611, 0.002165569766752119, 0.002716330083070922, 0.0013518631370850003, 0.0036691681174876494, 0.0018110568240233469, -8.330492669280978e-05, 0.0008419725939163056, 0.00038242179734051287, 0.006993756578029061, 0.003797265370085906, -0.002380435062147654, 0.0003153175778481151],
[-2.017087092829355e-05, 0.0016499474425699882, 0.027566572840611554, 0.023320231839116818, 0.011017081317978118, 0.007579862852443058, 0.0018110568240233469, 0.044239285033710135, 0.032673690883761465, 0.00039220720716468216, 0.02677531623044395, 0.004805064555832792, 0.020679099828244472, 0.015087647936948832, 0.02417726270919138],
[-2.4422614221109044e-05, 0.003317927185356137, 0.03292154596440467, 0.022942831017239103, 0.010356286907250049, 0.006700758121204668, -8.330492669280978e-05, 0.032673690883761465, 0.045364178425520756, -7.017688281837606e-05, 0.031562100906765936, 0.001305551028468704, 0.010854955992811359, 0.00889313277298686, 0.018056628714494854],
[4.241275893277256e-06, -0.000564518345520288, 0.0004312430099804605, 0.0005340143733843032, 0.0009074425904024753, 0.00032771198990758473, 0.0008419725939163056, 0.00039220720716468216, -7.017688281837606e-05, 0.00026051813550002245, 4.6935342995813714e-05, 0.001336206409283164, 0.0008923121006413292, -0.0005872164445629134, 4.056810731132543e-06],
[-1.3466469332478134e-05, 0.0021897969485737156, 0.022699114680823067, 0.018475403141656223, 0.007456222255356332, 0.005636998605227377, 0.00038242179734051287, 0.02677531623044395, 0.031562100906765936, 4.6935342995813714e-05, 0.024478012763308153, 0.002058578476711291, 0.012627597858447878, 0.010566580513584384, 0.018181596518484344],
[-4.196650508030333e-06, -0.004370993985083229, 0.003334305057686394, 0.0046012757021326655, 0.0035813015011707285, 0.002803558107474983, 0.006993756578029061, 0.004805064555832792, 0.001305551028468704, 0.001336206409283164, 0.002058578476711291, 0.01569594696994886, 0.008138646905896746, -0.0032838177431510672, 0.0016694589637978126],
[2.3501161899250124e-05, -0.0011275231435171364, 0.010342381089397099, 0.0137707185966833, 0.006619900155445983, 0.004979468103244064, 0.003797265370085906, 0.020679099828244472, 0.010854955992811359, 0.0008923121006413292, 0.012627597858447878, 0.008138646905896746, 0.025999162764182456, 0.008710788192774483, 0.01534709992699801],
[-8.950559875112546e-07, 0.024041591563167066, 0.006319037599625623, 0.0069283621748419235, 0.0011421896830378644, 0.002602963422000952, -0.002380435062147654, 0.015087647936948832, 0.00889313277298686, -0.0005872164445629134, 0.010566580513584384, -0.0032838177431510672, 0.008710788192774483, 0.04894710522775687, 0.012224541739680224],
[-1.1566003069897717e-05, -0.0008276031415378538, 0.011742902756698457, 0.014641442733174859, 0.0032533733564928152, 0.0046978568722502246, 0.0003153175778481151, 0.02417726270919138, 0.018056628714494854, 4.056810731132543e-06, 0.018181596518484344, 0.0016694589637978126, 0.01534709992699801, 0.012224541739680224, 0.026601540593400724]])
n = len(names)
b = np.ones(n)/n
eq = np.isin(names,"EEM EFA IWM QQQ SPY XLE XLF".split()).astype(float)
mu = .04+.127525*beta
assert np.linalg.eigvalsh(C).min()>0
def vol(w):
    return np.sqrt(w@C@w)
def trade(w,p):
    return abs(w-p).sum()/2
def extreme(d,t):
    result = linprog(d,A_eq=[np.ones(n),mu],b_eq=[1,t],
        A_ub=[eq],b_ub=[.45],bounds=(0,.1),method="highs")
    assert result.success,result.message
    return result.x
def solve(l1=0,l2=0,t=.10,p=b,s=b,cov=C):
    # L1 centrata sul portafoglio p, L2 sulla strategia s
    assert min(l1,l2)>=0
    I = np.eye(n)
    H = np.c_[np.vstack([np.ones(n),mu]),np.zeros((2,n))]
    G = np.vstack([np.c_[I,-I],np.c_[-I,-I],np.r_[eq,0*b]])
    h = np.r_[p,-p,.45]
    y = extreme(np.zeros(n),t)
    def f(x):
        w=x[:n]
        value=.5*w@cov@w+.5*l2*((w-s)@(w-s))+l1*x[n:].sum()
        grad=np.r_[cov@w+l2*(w-s),np.full(n,l1)]
        return 100*value,100*grad
    bounds=[(0,.1)]*n+[(0,1)]*n
    result = minimize(f,np.r_[y,abs(y-p)],jac=True,method='SLSQP',
        bounds=bounds,constraints=[
        dict(type='eq',fun=lambda x:H@x-[1,t],jac=lambda x:H),
        dict(type='ineq',fun=lambda x:h-G@x,jac=lambda x:-G)],
        options=dict(ftol=1e-14,maxiter=500))
    x=result.x
    assert result.success,result.message
    assert max(abs(H@x-[1,t]))<1e-8 and max(G@x-h)<1e-8
    grad=f(x)[1]/100
    lp=linprog(grad,A_ub=G,b_ub=h,A_eq=H,b_eq=[1,t],bounds=bounds,
               options={'dual_feasibility_tolerance':1e-9})
    assert lp.success and abs(grad@x-lp.fun)<1e-7
    return x[:n]
params = [(0,0),(0,.02),(.0005,0),(.00025,.01)]
W = np.array([solve(*pair) for pair in params])
for name,row in zip(names,W.T):
    print(name,np.round(100*row,4))
for w in W:
    print("Vol, TE, rotazione, N eff., azioni",100*vol(w),100*vol(w-b),
          100*trade(w,b),1/(w@w),100*eq@w)
for t in [.10,.116]:
    for symbol in ['DBC','EEM','GLD','QQQ','SPY','XLF']:
        unit = np.eye(n)[names.index(symbol)]
        print(t,symbol,100*unit@extreme(unit,t),100*unit@extreme(-unit,t))
print("Condizionamento",np.linalg.cond(C),np.linalg.cond(C+.02*np.eye(n)))

# %% Posizioni attive
labels=['MVO','Ridge','Lasso attivo','Elastic Net']
fig=go.Figure()
for key,w in zip(labels,W):
    fig.add_bar(y=names,x=100*(w-b),name=key,orientation='h')
    assert abs(beta@w-(.10-.04)/.127525)<1e-8
fig.update_layout(template='plotly_white',barmode='group',height=680,
    xaxis_title='Scostamento da EW (pp)',yaxis=dict(autorange='reversed',dtick=1),
    legend=dict(orientation='h',y=1.11),margin=dict(l=56,r=16,t=85,b=55))
fig.show()

# %% Portafoglio corrente
p = W[0]*(1+np.array([.003,-.04,.02,.03,.01,-.02,-.01,.04,.08,.002,.06,-.04,.01,-.05,-.03]))
p /= p.sum()
rebalance=solve(.00025,.01,p=p,s=b)
for w in (W[3],rebalance):
    order=100000*(w-p)
    print("Ordini USD",np.round(order,2))
    print("Rotazione, costo, TE",trade(w,p),.001*abs(order).sum(),vol(w-b))
    assert abs(order.sum())<1e-6

# %% Rotazione
l1grid=np.linspace(0,.001,21)
l2grid=np.linspace(0,.04,21)
turn=np.empty((21,21))
te=np.empty_like(turn)
for i,l2 in enumerate(l2grid):
    for j,l1 in enumerate(l1grid):
        w=solve(l1,l2,p=p,s=b)
        turn[i,j]=100*trade(w,p)
        te[i,j]=100*vol(w-b)
assert np.max(np.diff(turn,axis=1))<.001
def surface(z,label,step):
    fig=go.Figure(go.Surface(x=10000*l1grid,y=l2grid,z=z,
        colorscale='Viridis',showscale=False,
        contours_z=dict(show=True,start=0,end=z.max(),size=step,
                        color='white',project_z=True)))
    fig.add_scatter3d(x=[2.5],y=[.01],z=[z[5,5]],mode='markers',
                      marker=dict(color='orangered',size=5))
    fig.update_layout(height=480,margin=dict(l=0,t=0,b=0,r=0),
        scene=dict(xaxis_title='λ₁ × 10⁴',yaxis_title='λ₂',
                   zaxis_title=label,camera_eye=dict(x=1.6,y=-1.65,z=1.25)))
    return fig
fig=surface(turn,'Rotazione (%)',1)
fig.show()

# %% Tracking error
fig=surface(te,'TE annua (%)',.1)
fig.show()

# %% ADMM
def admm(l1,l2,rho=.02):
    A = np.vstack([np.ones(n),mu])
    H = C+(rho+l2)*np.eye(n)
    K = np.block([[H,A.T],[A,np.zeros((2,2))]])
    z,u = b.copy(),np.zeros(n)
    def prox(v):
        return np.clip(b+np.sign(v-b)*np.maximum(abs(v-b)-l1/rho,0),0,.1)
    for it in range(1,10001):
        x = np.linalg.solve(K,np.r_[rho*(z-u)+l2*b,1,.10])[:n]
        old = z.copy()
        v = x+u
        z = prox(v)
        if eq@z>.45:
            lo,hi = 0.,max(1.,v.max()+1.)
            for _ in range(48):
                mid = (lo+hi)/2
                if eq@prox(v-mid*eq)>.45:
                    lo=mid
                else:
                    hi=mid
            z=prox(v-hi*eq)
        u += x-z
        if max(np.linalg.norm(x-z),rho*np.linalg.norm(z-old))<1e-10:
            return z,it
    raise RuntimeError("ADMM non convergente")
for pair,w in zip(params,W):
    z,it=admm(*pair)
    print(pair,it,max(abs(z-w)))
    assert max(abs(z-w))<5e-6

# %% Rischio di coda
from scipy.stats import norm,t
for w in W:
    sigma=vol(w)/np.sqrt(252)
    for law in [norm(),t(5,scale=np.sqrt(3/5))]:
        quant=law.ppf(.99)
        es=law.expect(lambda z:z,lb=quant)/.01
        print("VaR, ES (%)",100*(sigma*quant-.10/252),100*(sigma*es-.10/252))

# %% Stabilità
rng=np.random.default_rng(808)
L=np.linalg.cholesky(C)
distance=np.empty((120,4))
for k in range(len(distance)):
    R=rng.normal(size=(756,n))@L.T
    sample=np.cov(R,rowvar=False,ddof=1)
    for j,pair in enumerate(params):
        candidate=solve(*pair,cov=sample)
        distance[k,j]=100*trade(candidate,W[j])
print("Quantili 10%, 50%, 90%",np.quantile(distance,[.10,.50,.90],axis=0))
fig=go.Figure()
for label,col in zip(['MVO','Ridge','Lasso','Elastic Net'],distance.T):
    fig.add_scatter(x=np.sort(col),y=100*np.arange(1,len(col)+1)/len(col),
        name=label,mode='lines',line_shape='hv')
fig.update_layout(template='plotly_white',height=400,
    xaxis_title='Capitale riallocato (%)',yaxis_title='Probabilità cumulata (%)',
    legend=dict(orientation='h',y=1.19),margin=dict(l=60,t=75,r=12,b=60))
fig.show()
