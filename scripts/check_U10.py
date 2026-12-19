"""Recomputes the numbers in Unit 10. Run: python check_U10.py"""
import numpy as np
from math import *
from common import Checks, page_code, ok
t = Checks(); s = lambda x: 1/(1+exp(-x)); ev = np.linalg.eigvalsh
R = sorted(np.roots([4,0,-8,1]).real); F = lambda x: x**4-4*x*x+x; t('minima', ok(R,[-1.47,.13,1.35],5e-3) and ok([F(R[0]),F(R[2])],[-5.44,-2.62],5e-3))
t('logistic', ok(s(2.5),.92,5e-3) and 440000 < (2000/3)**2 < 445000); t('P2', ok([.1*exp(-1),.1/2,.05*(1+cos(pi/2))],[.0368,.05,.05],5e-5))
t('P3', ok(np.linalg.solve([[3,1],[1,3]],[5,7]),[1,2]) and ok(ev([[3,1],[1,3]]),[2,4]))
for a, e in ((.4,[1.1,.7304,1.2756]),(.2,[.8,1.0304,.9795])):
    x = .5; o = []
    for _ in range(3): x -= a*4*x*(x*x-1); o.append(x)
    t('P4', ok(o,e,6e-5))
for k in (4,100):
    A = np.diag([1,k]); x = np.array([k,1.]); g = A@x; a = g@g/(g@A@g); q = (k-1)/(k+1); t('P5', ok(a,2/(1+k)) and ok(x-a*g,[q*k,-q]))
t('P5c', ok([log(1000)/-log(.6),log(1000)/-log(99/101)],[13.5,345.4],.05)); f = lambda x: exp(x)+x*x-4*x; d = lambda x: exp(x)+2*x-4; x = .8
for _ in range(20): x -= d(x)/(exp(x)+2)
t('P6b', ok([x,f(x)],[.8408,-.3380],6e-5) and round(d(.8),2) == -.17 and round(d(.9),2) == .26); x = 0; o = []
for _ in range(5): x -= .1*d(x); o += [x,f(x)]
t('P6c', ok(o,[.3,.2399,.5050,-.1080,.6383,-.2525,.7213,-.3078,.7713,-.3277],6e-5))
t('P7', 3*9-3 == 24); H = np.array([[5,2],[2,2]]); t('P8', ok(ev(H),[1,6]) and ok(H@[2,1],[12,6]) and ok(H@[1,-2],[1,-2])); X = np.array([1.,-2,.5]); h = 1e-4; L = lambda w: log(1+exp(-w@X)); w = np.array([.3,.1,-.2]); u = w@X
N = np.array([[(L(w+h*a+h*b)-L(w+h*a-h*b)-L(w-h*a+h*b)+L(w-h*a-h*b))/(4*h*h) for b in np.eye(3)] for a in np.eye(3)]); t('P10', ok(N,s(u)*s(-u)*np.outer(X,X),1e-5))
out = page_code('U10_Gradient_Descent_Convexity'); t('code', '1 [2.4, -0.6] 3.6' in out and '3 [0.864, -0.216] 0.4666' in out); t.done('U10')
