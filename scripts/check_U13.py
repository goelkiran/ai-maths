"""Recomputes the numbers in Unit 13. Run: python check_U13.py"""
import numpy as np
from common import Checks, page_code, ok
t = Checks(); r = np.random.default_rng(13); s2 = 2**.5
def pca(P): P = np.array(P,float); m = P.mean(0); C = P-m; S = C.T@C/len(P); w, v = np.linalg.eigh(S); return m, C, S, w[::-1], v[:,::-1]
m, C, S, w, v = pca([[1,5],[3,3],[5,9],[7,7]]); z = C@[1/s2,1/s2]; R = m+np.outer(z,[1/s2,1/s2]); t('worked', ok(m,[4,6]) and ok(S,[[5,3],[3,5]]) and ok(w,[8,2]) and ok(z,np.array([-4,-4,4,4])/s2) and ok(R[0],[2,4]) and ok(((R-m-C)**2).sum(1),2))
for _ in range(10):
    X = r.normal(size=(12,5))@r.normal(size=(5,5)); m, C, S, w, v = pca(X); B = v[:,:2]; Q = np.linalg.qr(r.normal(size=(5,2)))[0]
    t('theory', ok(((C-C@B@B.T)**2).sum(1).mean(),w[2:].sum(),1e-8) and ok(np.linalg.svd(C,compute_uv=False)**2/12,w,1e-8) and np.trace(Q.T@S@Q) <= w[:2].sum()+1e-9)
t('storage', round(1e7*768*4/1e9) == 31 and round(1e7*128*4/1e9) == 5 and 768/128 == 6)
m, C, S, w, v = pca([[1,2],[3,3],[4,7],[8,8]]); z = C@[1/s2,1/s2]; R = m+np.outer(z,[1/s2]*2); t('P1', ok(w,[12.25,.75]) and ok(z,[-4.24,-2.12,1.41,4.95],5e-3) and ok(R,[[1,2],[2.5,3.5],[5,6],[7.5,8.5]]) and ok(((R-m-C)**2).sum(1),[0,.5,2,.5]) and round(12.25/13,2) == .94)
l = np.array([30,10,5])**2/100; t('P2', ok(l,[9,1,.25]) and round(9/10.25,3) == .878 and round(10/10.25,3) == .976); A = np.array([[2,1],[1,2]]); t('P3', (A@A@A@[1,0] == [14,13]).all() and (A@A@[1,0] == [5,4]).all())
t('P4', round(9/16,2) == .56 and round(13/16,2) == .81); m, C, S, w, v = pca([[x,s] for s in (1,-1) for x in (-10,0,10)]); t('P5', ok(S,np.diag([200/3,1]))); D = np.diag([1,2]); S = np.array([[5,3],[3,5]]); t('P6', ok(D@S@D,[[5,6],[6,20]]) and ok(D@S@D@[1,2],[17,46]))
P = np.array([[2,1],[1,2],[-2,-1],[-1,-2]]); m, C, S, w, v = pca(P); I = lambda b: ((P**2).sum(1)-(P@b)**2).sum(); t('P7', ok(w,[4.5,.5]) and ok([I(np.array([1,1])/s2),I(np.array([1,-1])/s2)],[2,18]))
P = np.array([[1,200],[2,100],[3,400],[4,300],[5,500]]); m, C, S, w, v = pca(P); Z = C/C.std(0); b = np.array([1,1])/s2; t('P8', ok(S,[[2,160],[160,20000]]) and ok(abs(v[:,0]),[.008,1],5e-4) and ok(Z.T@Z/5,[[1,.8],[.8,1]]) and ok(Z@b,[-1.5,-1.5,.5,.5,2]) and ok((np.array([4,500])-m)/C.std(0)@b,1.5))
X = np.array([[1,-1,0],[1,-1,0],[1,1,-2],[0,0,0]]); S = X@X.T/3; t('P9', ok(X.sum(1),0) and ok(X.T@X,[[3,-1,-2],[-1,3,-2],[-2,-2,4]]) and ok(S@[0,0,1,0],[0,0,2,0]) and ok(S@[1,1,0,0],np.array([4,4,0,0])/3) and ok(np.trace(S),10/3))
out = page_code('U13_PCA'); t('code', '[8. 2.]' in out and 'kept 0.8' in out and '[-2.83 -2.83  2.83  2.83]' in out and '[2.0, 4.0]' in out); t.done('U13')
