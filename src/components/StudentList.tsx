import React from 'react';

interface Student {
  id: number;
  name: string;
  grade: string;
 
}

const students: Student[] = [
  { id: 1, name: '|¤<115998>¤|', grade: 'A' },
  { id: 2, name: '|¤<135688>¤|', grade: 'B'},
  { id: 3, name: '|¤<138135>¤|', grade: 'A-' },
  { id: 4, name: '|¤<515338>¤|', grade: 'B+'  },
  { id: 5, name: '|¤<788328>¤|', grade: 'A' },
];

const StudentList: React.FC = () => {
  return (
    <div>
      <h2>Elever i klassen</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>ID</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Namn</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Betyg</th>
   
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{student.id}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{student.name}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{student.grade}</td>
         
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;