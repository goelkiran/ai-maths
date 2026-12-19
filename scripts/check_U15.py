"""Recomputes the numbers in Unit 15. Run: python check_U15.py"""
import numpy as np
from common import Checks, page_code, ok
t = Checks(); r = np.random.default_rng(15)
def sm(s): e = np.exp(s-s.max(-1,keepdims=True)); return e/e.sum(-1,keepdims=True)
X = np.array([[1,0,1,0],[0,1,0,1],[1,1,0,0.]]); s = np.array([1,.5,1.5]); w = sm(s); o = w@X; x = X[2]+o; h = (x-x.mean())/x.std(); p = sm(X@h); y = np.array([1,0,0]); e = 6e-4
t('worked', ok((np.array([2,1,0,0])@X.T)/2,s) and ok(w,[.307,.186,.507],e) and ok(o,[.814,.693,.307,.186],e) and ok(x.mean(),1) and ok(x.std(),.756,e) and ok(h,[1.077,.917,-.917,-1.077],e) and ok(h@h,4) and ok(X@h,[.160,-.160,1.994],e) and ok(p,[.125,.091,.784],e) and round(-np.log(p[0]),3) == 2.077)
E = X-np.outer(p-y,h); q = sm(E@h); t('step', ok(E@h,[3.659,-.524,-1.141],e) and round(q[0],3) == .977 and round(-np.log(q[0]),3) == .023); t('row 2', ok(sm(np.array([0,1.])),[.27,.73],5e-3))
R = lambda a: np.array([[np.cos(a),-np.sin(a)],[np.sin(a),np.cos(a)]]); a, b = r.normal(size=(2,2)); th = np.pi/6; t('RoPE', all(ok((R(m*th)@a)@(R(n*th)@b), a@R((n-m)*th)@b) for m, n in ((3,1),(8,6),(2,9)))); c = np.array([1,0]); t('P6', ok((R(3*th)@c)@(R(th)@c),.5) and ok((R(8*th)@c)@(R(6*th)@c),.5))
t('P2', ok(sm(np.array([1.,2])),[.269,.731],e) and round(1/(np.e+np.e**2+1),2) == .09); v = np.array([2,4,6,8.]); L = lambda v: (v-v.mean())/v.std(); t('P3', ok(L(v),[-1.342,-.447,.447,1.342],e) and ok(L(10*v+3),L(v)))
d = 768; layer = 12*d*d+13*d; t('P4', layer == 7087872 and 12*layer == 85054464 and 12*layer+50257*d+1024*d+2*d == 124439808 and 144*d*d == 84934656 and 124439808-84934656-38597376-786432 == 121344)
Q, K, V = (r.normal(size=(4,4)) for _ in range(3)); Y = r.normal(size=(5,4)); A = lambda Y: sm((Y@Q)@(Y@K).T/2)@(Y@V); P = np.eye(5)[r.permutation(5)]; t('P5', ok(A(P@Y),P@A(Y))); t('P7', ok(sm(10*s),[.0067,.00005,.9933],1e-4)); t('P8', ok([1.1**10,.9**10],[2.59,.35],5e-3))
f = lambda z: sm(z)@X; g = (f(s+[1e-6,0,0])-f(s-[1e-6,0,0]))/2e-6; t('P9', ok(g,w[0]*(X[0]-o),1e-7) and ok(g,[.057,-.213,.213,-.057],e)); t('P10', 2*32*8192*4096*2 == 4*2**30)
out = page_code('U15_Transformer_Maths'); t('code', '[0.307 0.186 0.506]' in out and 'loss 2.077' in out and 'loss 0.023' in out); t.done('U15')
