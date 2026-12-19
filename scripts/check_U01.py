"""Recomputes the numbers in Unit 1. Run: python check_U01.py"""
import numpy as np
from common import Checks, page_code, rref, ok
t = Checks(); rk = np.linalg.matrix_rank; r = np.random.default_rng(1)
t('intro', ok(np.array([[1,2,1],[2,1,1],[1,1,2],[3,1,2]])@[2,1,3], [7,8,9,13])); t('inv', ok(np.linalg.inv([[2,1],[5,3]]), [[3,-1],[-5,2]]))
A = np.array([[1,2,1,0,2],[2,4,1,1,7],[1,2,2,1,3],[3,6,2,1,9]]); b = np.array([3,3,4,6])
t('worked', rref(np.c_[A,b])[:3] == [[1,2,0,0,3,1],[0,0,1,0,-1,2],[0,0,0,1,2,-1]] and ok(A@[1,0,2,-1,0],b) and ok(A@np.array([[-2,1,0,0,0],[-3,0,1,-2,1]]).T,0) and rk(np.c_[A,[3,3,4,7]]) == 4)
t('circuit', ok(np.linalg.solve([[1,-1,-1],[2,4,0],[0,-4,3]],[0,10,2]),[3,1,2]))
X = np.array([[0,1],[1,1],[2,1]]); t('line', ok(X@[2,1],[1,3,5]) and rk(np.c_[X,[1,3,6]]) == 3 and ok(np.linalg.lstsq(X,np.array([1,3,6]),rcond=None)[0],[2.5,.83],5e-3))
def sol(A, b, xp, *N): A = np.array(A); return ok(A@xp,b) and all(ok(A@n,0) for n in N) and A.shape[1]-rk(A) == len(N)
t('P1', sol([[1,1,1],[2,3,1],[1,-1,2]],[4,9,1],[1,2,1])); t('P2', sol([[1,1,1],[2,2,2],[1,-2,1]],[3,6,0],[2,1,0],[-1,0,1])); t('P3', sol([[1,-3,2],[2,-6,4],[-1,3,-2]],[4,8,-4],[4,0,0],[3,1,0],[-2,0,1]))
t('P4', sol([[1,1,1],[1,2,3],[1,3,5]],[2,5,8],[-1,3,0],[1,-2,1]) and rk([[1,1,1],[1,2,3],[1,3,4]]) == 3 and rk([[1,1,1,2],[1,2,3,5],[1,3,5,9]]) == 3)
t('P5', sol([[1,1,2],[1,3,-4]],[0,0],[0,0,0],[-5,3,1]) and sol([[1,-2,4],[2,-4,8],[-3,6,-12]],[0]*3,[0]*3,[2,1,0],[-4,0,1]))
for n in (2,3,6):
    m = d = 0
    for j in range(n,0,-1): d += 1; m += j-1
    f = sum((n-k)*(n-k) for k in range(1,n)); t('P6', d == n and m == n*(n-1)//2 and f == n*(n-1)*(2*n-1)//6)
C = r.normal(size=(4,2)); A = np.c_[C, 2*C[:,0]-C[:,1], C.sum(1)]; t('P7', sol(A, A@[3,1,0,0],[3,1,0,0],[2,-1,-1,0],[1,1,0,-1]))
def put(*p):
    M = np.zeros((4,4))
    for i,j in p: M[i,j] = r.uniform(1,2)
    return rk(M)
t('P8', put((0,0),(1,1),(2,2)) == 3 and put((0,0),(0,1),(0,2)) == 1 == put((0,0),(1,0),(2,0)) and put((0,0),(0,1),(1,2)) == 2 == put((0,0),(0,1),(1,0)))
L = np.tril(r.normal(size=(5,5)))@np.tril(r.normal(size=(5,5))); t('P9', ok(np.triu(L,1),0))
t('P10', ok(np.linalg.solve([[2,-1,0],[-1,2,-1],[0,-1,2]],[0,0,100]),[25,50,75]) and sol([[1,-1,0],[-1,2,-1],[0,-1,1]],[0]*3,[0]*3,[1,1,1]))
out = page_code('U01_Linear_Systems'); t('code', '6 3 3' in out and '0 3 4' in out and '[3. 3. 4. 6.]' in out and 'True' in out)
t.done('U01')
