/**
 * Define the Course and Assignment concepts using the class notations
 */


// course class with attributes to be set
class Course {

    constructor(courseName, instructor, creditHours, assignments) {  // constructor for the class to set all the attributes
        // set all attributes
        this.courseName = courseName;  // course name
        this.instructor = instructor;  // course instructor
        this.creditHours = creditHours; 
        this.assignments = assignments;

        this.courseInfo = function () {  // print func for course copied from plain objects js
            
            // this is from the plainObjects file. 
            console.log('Course: ' + this.courseName + 
                        ' | Instructor: ' + this.instructor + 
                        ' | Credit Hours: ' + this.creditHours);
            console.log('Assignments >>>');
            for (let a of this.assignments)
                a.printAssignment();
        }

    }

}


class Assignment {  // assignment with the class syntax
    constructor(title, dueDate) {  // constructor for assingment

        this.title = title;  // assign title 
        this.dueDate = dueDate;  // assign due date

        this.printAssignment = function () {  // print function for assignment
            console.log('   Title: ' + this.title + ' | Due Date: ' + this.dueDate);
        }

    }
}

// create the objects using the classes

// create all the assignment objects
let a1 = new Assignment('Project Proposal','Jan 15');
let a2 = new Assignment('Midterm Report','Feb 20');
let a3 = new Assignment('Final Report','Mar 30');
let a4 = new Assignment('Presentation','Apr 10');

// then create the course objects and pass the assignment objects as arguments 
// to initiate each object with the correct attributes
let c1 = new Course("Software Engineering", "Dr. Pepper", 3, [a1, a2]);
let c2 = new Course("Data Science", "Dr. Evil", 6, [a3, a4]);

// now print each course with the course information method that displays
// the formatted messages properly as expected 
c1.courseInfo();
c2.courseInfo();
