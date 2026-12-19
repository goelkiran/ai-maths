"""Recomputes the numbers in Unit 3. Run: python check_U03.py"""
import numpy as np
from common import Checks, page_code, rref, ok
t = Checks(); rk = np.linalg.matrix_rank; r = np.random.default_rng(3); col = lambda *v: np.array(v, float).T
A = col([1,0,2,-1,1],[2,1,3,0,1],[1,-1,3,-3,2],[0,1,1,1,0]); t('worked', rref(A)[:3] == [[1,0,3,0],[0,1,-1,0],[0,0,0,1]] and ok(A@[-3,1,1,0],0))
P = np.array([[0,0,0,1],[0,1,1,0],[1,0,-2,0]]); t('pendulum', rk(P) == 3 and ok(P@[2,-1,1,0],0)); t('LoRA', 2*4096*8 == 65536 and 4096**2/65536 == 256 and 4096**2 == 16777216)
t('P1', rref(col([1,2,1],[3,1,-2],[5,5,0]))[:2] == [[1,0,2],[0,1,1]]); t('P2', rk(col([1,0,2,-1],[0,1,1,3],[1,1,0,1])) == 3)
t('P3', all(c == 2*a-b for a,b,c in ((1,0,2),(0,1,-1))) and 2**2 != 0); V = np.array([[1,0,1,2,1],[2,1,0,3,1],[0,1,-2,-1,-1],[1,1,1,1,0]]); t('P4', rk(V) == 3 and ok(V[1]-2*V[0],V[2]))
t('P5', ok(np.linalg.det([[1,0,1],[1,1,0],[0,1,1]]),2) and rk([[1,0,-1],[-1,1,0],[0,-1,1]]) == 2)
A = np.array([[1,2,0,1],[2,4,1,1],[3,6,1,2]]); t('P6', rref(A)[:2] == [[1,2,0,1],[0,0,1,-1]] and ok(A@np.array([[-2,1,0,0],[-1,0,1,1]]).T,0) and ok(A[2],A[0]+A[1]))
t('P7', ok(2*np.array([[1,0],[0,-1]])-3*np.array([[0,1],[1,0]]),[[2,-3],[-3,-2]]))
M = np.triu(r.normal(size=(3,5)),1); M[2,3] = 0; M[1,1] = 0; t('P8', rk(M) == 3 and M[0,1] != 0 != M[1,2] and M[2,4] != 0)
R = lambda a,b,c: r.normal(size=(a,c))@r.normal(size=(c,b)); t('P9', rk(R(60,60,4)+R(60,60,4)) == 8)
D = np.array([[1,1,0,0],[1,-3,1,2],[-2,0,-1,0]]); t('P10', rk(D) == 3 and ok(D@[1,-1,-2,-1],0))
out = page_code('U03_Vector_Spaces_Rank'); t('code', out.split('\n')[:3] == ['3 3','3','[3.0, -1.0]']); t.done('U03')
