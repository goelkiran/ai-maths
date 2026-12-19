"""Recomputes the numbers in Unit 14. Run: python check_U14.py"""
import numpy as np
from common import Checks, page_code, ok
t = Checks(); r = np.random.default_rng(14); s2 = 2**.5
def kkt(X, y, a, w, b): X, y, a = np.array(X,float), np.array(y,float), np.array(a,float); f = X@w+b; return (a >= 0).all() and ok(a@y,0) and ok((a*y)@X,w) and (y*f >= 1-1e-9).all() and ok(a*(1-y*f),0) and ok(a.sum(),np.dot(w,w))
Q = lambda X, y, a: np.sum(a)-.5*np.sum(((np.array(a)*y)@np.array(X,float))**2)
X, y = [[0,2],[2,0],[3,3]], np.array([-1,-1,1]); t('worked', kkt(X,y,[1/8,1/8,1/4],[.5,.5],-2) and ok(2/(.5*s2),2*s2))
for _ in range(5): a, b = r.uniform(0,1,2); t('worked Q', ok(Q(X,y,[a,b,a+b]),2*(a+b)-.5*(10*a*a+12*a*b+10*b*b)))
c = lambda p: (p[0]-110)/50+(240-p[1])/50; t('figure', all(ok(c(p),k) for p, k in (((110,140),2),((210,240),2),((260,90),6),((30,60),2),((250,280),2),((190,20),6),((360,190),6),((90,20),4),((350,280),4),((160,190),2))) and c((120,200)) < 2 > c((155,235)) and c((310,80)) > 6 < c((325,120)))
f = lambda p: 3*p[0]+4*p[1]-10; t('P1', ok([f(p) for p in ((3,4),(2,1.2),(1,2),(0,1))],[15,.8,1,-6])); t('P2', kkt([[0,0],[2,2],[4,0]],[-1,1,1],[.25,.25,0],[.5,.5],-1))
k = lambda x, z: (x@z+1)**2+3*(x@z)**2; ph = lambda x: np.r_[2*np.outer(x,x).ravel(),s2*x,1]
for n in (1,3): x, z = r.normal(size=(2,n)); t('P6', ok(k(x,z),ph(x)@ph(z)) and len(ph(x)) == n*n+n+1)
X = r.normal(size=(8,3)); t('P7', np.linalg.eigvalsh(np.exp(X@X.T)).min() > -1e-8 and np.linalg.eigvalsh(np.tanh(np.array([[0,0],[0,1.]])-1)).min() < 0); t('P9', kkt([[0,0],[4,0],[0,2]],[1,-1,-1],[5/8,1/8,1/2],[-.5,-1],1) and round(2/1.25**.5,2) == 1.79)
for _ in range(5): a, b = r.uniform(0,1,2); t('P9 Q', ok(Q([[0,0],[4,0],[0,2]],np.array([1,-1,-1]),[a+b,a,b]),2*a+2*b-8*a*a-2*b*b))
P = np.array([[2,3],[0,1],[1,-2]]); y = np.array([1,-1,-1]); q = lambda a: a.sum()-.5*(13*a[0]**2+a[1]**2+5*a[2]**2)+3*a[0]*a[1]-4*a[0]*a[2]+2*a[1]*a[2]; t('P10', (P@P.T == [[13,3,-4],[3,1,-2],[-4,-2,5]]).all() and kkt(P,y,[.25,.25,0],[.5,.5],-1.5))
for _ in range(5):
    a = r.uniform(0,1,3); w, b = r.normal(size=2), r.normal(); t('P10 Q', ok(q(a),Q(P,y,a)) and ok(1-13*a[0]+3*a[1]-4*a[2],1-((a*y)@P)@P[0]) and ok(.5*w@w+a@(1-y*(P@w+b)), .5*w@w-w[0]*(2*a[0]-a[2])-w[1]*(3*a[0]-a[1]+2*a[2])-b*(a[0]-a[1]-a[2])+a.sum()))
phi = lambda x: np.array([1,x[0]**2,s2*x[0]*x[1],x[1]**2,s2*x[0],s2*x[1]]); O = np.array([[-1,-1],[-1,1],[1,-1],[1,1]],float); y = np.array([-1,1,1,-1]); t('P11', ok((1+O@O.T)**2,np.ones((4,4))+8*np.eye(4)) and kkt([phi(v) for v in O],y,np.ones(4)/8,np.array([0,0,-1/s2,0,0,0]),0))
out = page_code('U14_SVM_Kernels'); t('code', '[0.125 0.125 0.25 ]' in out and '[0.5 0.5]' in out and '-2.0' in out and 'line: None' in out); t.done('U14')
