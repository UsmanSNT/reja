print("===DEFINE FUNCTION (parameter) va CALL FUNCTION (argument)===")
# build in function >print( ) type()
# Functuion - reusable block of code
# Instade of block {} in JAVA, PYTHON uses indentation1

# DEFINE  parameter
def greet(a):
    print(f"How are you, {a}?")

def greeting(b):
    print(f"Hello, {b}!")

# CALL FUNCTION (argument)
result1 = greet("John")
print("result1:", result1)

result2 = greeting("Jane")
print("result2:", result2)


print("=======Keyword & default arguments=======") 

# DEFINE
def give_greet(name, age):
    print("give_greet is executed")
    return f"Hoy {name}, sening yoshing {age}da ekanligingni bilaman!"


#cALL 
result3 = give_greet("Usman", 25)
print("result3:", result3)

result4 = give_greet("Ali", 30)
print("result4:", result4)



#DEFINE
def calculate(a, b):
    c = a * b
    print(f"C ning qiymati: {c} bo'ladi")
    

#Call
calculate(10, 20)