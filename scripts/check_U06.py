"""Recomputes the numbers in Unit 6. Run: python check_U06.py"""
import numpy as np
from common import Checks, page_code, ok
t = Checks(); sv = lambda A: np.linalg.svd(np.array(A,float),compute_uv=False); N = np.linalg.norm; s2 = 2**.5
A = np.array([[4,7,5],[-4,5,7]]); U = np.array([[1,1],[1,-1]])/s2; V = np.array([[0,1/s2,1/s2],np.array([4,1,-1])/18**.5,[-1/3,2/3,-2/3]])
t('worked', ok(A@A.T,[[90,54],[54,90]]) and ok(V@V.T,np.eye(3)) and ok(U@np.array([[12,0,0],[0,6,0]])@V,A)); t('picture', ok(sv([[3,0],[4,5]]),[6.7,2.2],.05))
t('shear', ok(sv([[1,1],[0,1]]),[1.618,.618],5e-4)); s = sv([[5,4,1],[4,5,1],[1,1,5],[2,1,4]]); t('films', ok(s,[10.1,5.4,1.1],.06) and .985 < (s[:2]**2).sum()/(s**2).sum() < .995)
t('storage', 50*2001 == 100050); t('P2', round(100/117,3) == .855 and round(116/117,3) == .991); t('P3', 100*5001 == 500100 and 799*5001 < 4e6 <= 800*5001)
A = np.array([[1,0],[0,1],[1,1]]); U = np.array([[1,1,2]/np.array(6**.5),[1,-1,0]/np.array(s2),[1,1,-1]/np.array(3**.5)]).T; t('P4', ok(U.T@U,np.eye(3)) and ok(U@[[3**.5,0],[0,1],[0,0]]@np.array([[1,1],[1,-1]])/s2,A))
t('P5', ok(sv([[2,4],[1,2],[3,6]]),[70**.5,0]) and round(70**.5,2) == 8.37); A = np.array([[-1.5,3.5],[3.5,-1.5]]); t('P6', ok(np.linalg.eigvalsh(A),[-5,2]) and ok(sv(A),[5,2]) and ok(N(A-[[-2.5,2.5],[2.5,-2.5]],2),2) and ok(N(A-[[1,1],[1,1]],2),5))
t('P7', ok(np.array([[0,-1],[1,0]])@np.diag([2,1]),[[0,-1],[2,0]])); A = np.array([[1,1],[1,1.001]]); t('P9', ok(A@[2,0],[2,2]) and ok(A@[1,1],[2,2.001]) and ok(sv(A),[2,.0005],1e-3) and 3900 < sv(A)[0]/sv(A)[1] < 4100)
out = page_code('U06_SVD'); t('code', '[12.0, 6.0]' in out and out.count('True') == 2 and '6.0' in out); t.done('U06')
