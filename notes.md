## CREATING OBJECTS

To create objects we use 
   ## 1.curly braces
   ## 2.property name
   ## 3.property value

To access values in objects we use two ways
## 1. by writing the variable name and in square bracket by writing the property name
  eg. dog['color'] // value is brown;

## 2.another way is after the variable name by writing dot and the property name like
  eg. dog.color // result is brown;

## UPDATING OBJECTS

we can change the properties of objects;

similar to above 
 ## 1. variableName['propertyName'] = 'value';
 ## 2. variableName.propertyName = 'value;

## when we change the value of the object property , Js has no problem it change the value and the datatype;

# we can also assign to a variable the property name of an object 
  eg. in dog variable we have color property name we can do

    variable = 'color'
    console.log(dog[variable]);
    inside variable we have color object property name and we render the green color;
# but in this case when we assign the property name to a variable the property name is written as a string;