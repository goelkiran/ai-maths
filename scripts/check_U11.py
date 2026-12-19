"""Recomputes the numbers in Unit 11. Run: python check_U11.py"""
import numpy as np
from itertools import combinations
from math import *
from common import Checks, page_code, ok
t = Checks(); out = page_code('U11_Optimisers'); E = {'gd':[.8,.64,.512],'momentum':[.8,.46,.062],'adagrad':[.9,.8331,.7805],'rmsprop':[.6838,.4989,.3692],'adam':[.9,.8004,.7016]}
for l in out.strip().split('\n'): m, v = l.split(' ',1); t(m, ok(eval(v),E[m]))
t('warmup', ok(3e-4*.1,3e-5) and 7*4 == 28)
t('P1', ok([log(2)/-log(b) for b in (.9,.99,.999)],[6.6,69,693],.2)); t('P2', ok([1/(1-.9),1/(1-.99),1/1.9,1/1.99],[10,100,.53,.5],4e-3))
t('P3', ok([1-1/sqrt(2)+1/sqrt(3)-.5,1+1/sqrt(2)+1/sqrt(3)+.5],[.37,2.78],6e-3)); B = [sum(c)/2 for c in combinations([1,3,5,7],2)]; t('P6', np.mean(B) == 4 and ok(np.var(B),5/3) and np.var([1,3,5,7]) == 5)
t('P5', ok(.8**2+100*19**2,.64+36100) and ok(.81+81,81.81)); x = [1,.6]; b = .4
for _ in range(2): x.append(x[-1]-.4*x[-1]+b*(x[-1]-x[-2]))
t('P7', ok(x[2:],[.2,-.04])); r = .9; t('P8', ok([1/sqrt(1-r**k) for k in (1,2,3)],[3.16,2.29,1.92],6e-3)); t('P11', ok([.01*.1*2,.01*.001*2],[.002,.00002])); t.done('U11')
