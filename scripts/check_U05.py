"""Recomputes the numbers in Unit 5. Run: python check_U05.py"""
import numpy as np
from common import Checks, page_code, ok
t = Checks(); P = np.linalg.matrix_power; ev = lambda A: np.sort(np.linalg.eigvals(np.array(A,float)).real); s2 = 2**.5
def pair(A, *lv): return all(ok(np.array(A)@v, l*np.array(v)) for l, v in lv)
t('picture', pair([[2,1],[1,2]],(3,[1,1]),(1,[1,-1]))); A = np.array([[1,4],[2,3]]); t('worked', pair(A,(5,[1,1]),(-1,[-2,1])) and ok(P(A,3),[[41,84],[42,83]]))
for k in range(1,6): t('A^k', ok(P(A,k), np.array([[5**k+2*(-1)**k,2*5**k-2*(-1)**k],[5**k-(-1)**k,2*5**k+(-1)**k]])/3))
t('springs', pair([[2,-1],[-1,2]],(1,[1,1]),(3,[1,-1])) and round(3**.5,2) == 1.73); G = np.array([[0,.5,1],[.5,0,0],[.5,.5,0]]); t('pagerank', pair(G,(1,[4,2,3])) and ok(P(G,200)@[1,0,0],np.array([4,2,3])/9,1e-6) and ok(np.array([4,2,3])/9,[.44,.22,.33],5e-3))
t('gradients', round(1.1**50) == 117 and round(.9**50,3) == .005); t('rank claim', np.linalg.matrix_rank([[0,1],[0,0]]) == 1 and ok(ev([[0,1],[0,0]]),0))
t('P1', pair([[4,1],[2,3]],(5,[1,1]),(2,[1,-2]))); t('P3', pair([[1,3],[3,1]],(4,[1,1]),(-2,[1,-1]))); t('P4', ok(P(np.array([[1,2],[2,-1]]),9),[[625,1250],[1250,-625]]))
S = np.array([[.9,.2],[.1,.8]]); t('P5', ok(ev(S),[.7,1]) and pair(S,(1,[2/3,1/3])) and ok(.7**10,.028,5e-4) and ok(P(S,10)@[1,0]-[2/3,1/3], .7**10*(np.array([1,0])-[2/3,1/3])))
L = np.array([[2,0,0],[1,2,0],[-1,1,2]]); t('P6', ok(L@L.T,[[4,2,-2],[2,5,1],[-2,1,6]]))
C = np.array([[11,-6,3],[5,0,-1],[-8,8,-6]]); t('P8', ok(ev(C),[-2,2,5],1e-8) and np.trace(P(C,7)) == 78125 and ok(np.linalg.det(C),-20) and 20**6 == 64000000)
t('P9', ok(P(np.array([[1,.1],[.1,1]]),50)@[1,0],[58.7,58.7],.06)); K = [[2,-1,0],[-1,2,-1],[0,-1,2]]; t('P10', pair(K,(2-s2,[1,s2,1]),(2,[1,0,-1]),(2+s2,[1,-s2,1])) and ok(np.sqrt([2-s2,2,2+s2]),[.77,1.41,1.85],5.5e-3))
x = np.array([1,2,-1,.5]); t('P11', ok(ev(np.eye(4)-.1*np.outer(x,x)), sorted([1-.1*x@x,1,1,1])))
out = page_code('U05_Eigenvalues'); t('code', '[-1.0, 5.0]' in out and '[[41.0, 84.0], [42.0, 83.0]]' in out and out.count('True') == 2 and '[[2.0, 0.0, 0.0], [1.0, 2.0, 0.0], [-1.0, 1.0, 2.0]]' in out); t.done('U05')
