import matplotlib.pyplot as plt

# 1. 8 known data points
hours = [1, 2, 3, 4, 5, 6, 7, 8]
marks = [20, 32, 40, 52, 60, 71, 80, 92]

# 2. Averages
avg_h = sum(hours) / 8
avg_m = sum(marks) / 8

# 3. Calculate slope (m) and intercept (b)
top = 0
bottom = 0
for i in range(8):
    top = top + (hours[i] - avg_h) * (marks[i] - avg_m)
    bottom = bottom + (hours[i] - avg_h) ** 2

m = top / bottom
b = avg_m - m * avg_h

# 4. Ask user and predict
x = float(input("Enter hours studied: "))
y = m * x + b
print("Predicted marks:", round(y, 2))

# 5. Show graph
plt.scatter(hours, marks, color="blue")
high = max(max(hours), x)
plt.plot([0, high], [b, m * high + b], color="red")
plt.scatter(x, y, color="green")
plt.xlabel("Hours Studied")
plt.ylabel("Marks")
plt.show()
