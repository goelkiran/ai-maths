"""Recomputes the numbers in Unit 8. Run: python check_U08.py"""
import numpy as np
from common import Checks, page_code, ok
t = Checks(); r = np.random.default_rng(8)
def num(f, x, h=1e-6):
    """Numerical derivative of f (any output shape) with respect to the array x."""
    x = np.array(x, float); g = np.zeros(np.shape(f(x)) + x.shape)
    for i in np.ndindex(x.shape): e = np.zeros(x.shape); e[i] = h; g[(...,) + i] = (np.asarray(f(x+e)) - np.asarray(f(x-e))) / (2*h)
    return g
near = lambda a, b: ok(a, b, 1e-5); A, B, X, W = r.normal(size=(3,3)), r.normal(size=(3,3)), r.normal(size=(4,3)), r.normal(size=(3,2)); x, b, c = r.normal(size=(3,3))
t('3.1', near(num(lambda v: v[0]*v[1]**2+v[0]**3,[2,3]),[9+12,12])); t('identities', near(num(lambda v: v@B@v,x),x@(B+B.T)) and near(num(lambda v: ((A@v-b)**2).sum(),x),2*(A@x-b)@A) and near(num(lambda M: b@M@c,A),np.outer(b,c)) and near(num(lambda M: np.trace(B@M),A),B.T))
K = num(lambda M: M@M.T, W); ex = np.zeros_like(K)
for p in range(3):
    for q in range(3): ex[p,q,p] += W[q]; ex[p,q,q] += W[p]
t('3.6', near(K,ex)); C = 1+np.exp(-1); t('worked', ok([np.exp(-1),C,C*C,np.log(C),C*C+np.log(C),2*C,1/C,2*C+1/C,(2*C+1/C)*(1-np.exp(-1)),2*(2*C+1/C)*(1-np.exp(-1))],[.3679,1.3679,1.8711,.3133,2.1844,2.7358,.7311,3.4668,2.1915,4.383],2e-4))
sm = lambda z: np.exp(z)/np.exp(z).sum(); p = sm(np.array([2.,1,0])); t('softmax', ok(p,[.665,.245,.090],5e-4) and ok(p-[0,1,0],[.665,-.755,.090],5e-4))
t('P1', near(num(lambda v: (2*v[0]+v[1]**3)**2,[1,2]),[4*10,6*4*10])); J = num(lambda v: np.array([v[0]*np.cos(v[1]),v[0]*np.sin(v[1])]),[2,.7]); t('P2', near(np.linalg.det(J),2) and near(np.linalg.norm(J[:,1]),2))
t('P3', near(num(lambda v: (np.exp(v[0])*np.cos(v[0]))**2+(np.exp(v[0])*np.sin(v[0]))**2,[.4]),2*np.exp(.8))); y = r.normal(size=4); t('P4', near(num(lambda w: ((X@w-y)**2).sum()+.3*w@w,x),2*(X@x-y)@X+.6*x) and near(num(lambda v: ((A.T@v)**2).sum()+(b@v)**2,x),2*x@A@A.T+2*(b@x)*b))
t('P5', near(num(lambda v: np.hypot(*v),[3,4]),[.6,.8]) and round(np.hypot(3.1,4),4) == 5.0606); t('P6', near(num(lambda w: (w[2]*max(0,w[0]*2+w[1])-2)**2,[.5,0,3]),[12,6,2]))
z = r.normal(size=4); p = sm(z); t('P7', near(num(sm,z),np.diag(p)-np.outer(p,p)) and near(num(lambda v: -np.log(sm(v)[2]),z),p-np.eye(4)[2]))
G0 = r.normal(size=(4,2)); L = lambda Y: (Y**3*G0).sum(); G = 3*(X@W)**2*G0; t('P8', near(num(lambda M: L(X@M),W),X.T@G) and near(num(lambda M: L(M@W),X),G@W.T))
Q, Ke = r.normal(size=(2,4,3)); D = num(lambda M: M@Ke.T,Q); t('P9', D.size == 192 and (abs(D) > 1e-9).sum() == 48 and 1000**3*64 == 64e9 and 64e9*4 == 256e9); t('P10', near(-num(lambda v: 1/np.linalg.norm(v),[1,2,2]),np.array([1,2,2])/27))
out = page_code('U08_Gradients_Backprop'); t('code', '2.1844 4.3829 4.3829' in out); t.done('U08')
