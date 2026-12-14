from relation_first import Arrow, evaluate, reverse

path = (Arrow("A", 2), Arrow("M", 3), Arrow("E", 2), Arrow("A", 7))
trace = []
assert evaluate(88, *reverse(*path), trace=trace) == 1
for step in trace:
    print(step.diagram())
