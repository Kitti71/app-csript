function doGet() {
  var html = HtmlService.createTemplateFromFile('index');
  return html.evaluate()
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .setSandboxMode(HtmlService.SandboxMode.IFRAME);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

function getWelcomeMessage() {
  return {
    message: "Hello from Server!",
    timestamp: new Date().toLocaleString(),
    user: "Test User"
  };
}

function getKPIData() {
  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = spreadsheet.getSheets()[0];
    const data = sheet.getDataRange().getValues();
    
    const dataWithoutHeader = data.length > 1 ? data.slice(1) : [];
    
    // เพิ่มการคำนวณ Achievement และสถานะผ่าน/ไม่ผ่าน
    const processedData = dataWithoutHeader.map(row => {
      const target = parseFloat(row[6]) || 0;           // Column G - Target
      const current = parseFloat(row[7]) || 0;          // Column H - CurrentValue
      const passingCriteria = parseFloat(row[8]) || 80; // Column I - PassingCriteria (ค่า default 80)
      
      let achievement = 0;
      let isPassed = false;
      let performanceStatus = '';
      
      if (target > 0) {
        achievement = (current / target) * 100;
        
        // 判定ผ่าน/ไม่ผ่านด้วย PassingCriteria
        if (achievement >= passingCriteria) {
          isPassed = true;
          performanceStatus = 'ผ่าน';
        } else {
          performanceStatus = 'ไม่ผ่าน';
        }
      } else {
        performanceStatus = 'ไม่มีเป้าหมาย';
      }
      
      // เพิ่มข้อมูล calculated ไปใน row
      return [...row, achievement, isPassed, performanceStatus];
    });
    
    return {
      success: true,
      data: processedData,
      count: processedData.length,
      columns: [
        'Id', 'code', 'kpi_id', 'kpi_name', 'type', 'project', 
        'Target', 'CurrentValue', 'PassingCriteria', 'Status', 'ResponsibleUser',
        'Achievement', 'IsPassed', 'PerformanceStatus'  // 2 columns ใหม่
      ]
    };
    
  } catch (error) {
    return {
      success: false,
      error: error.toString(),
      message: 'ไม่สามารถเชื่อมต่อกับ Google Sheets ได้'
    };
  }
}

function testSheetConnection(sheetId) {
  try {
    let spreadsheet;
    
    if (sheetId && sheetId.trim() !== '') {
      spreadsheet = SpreadsheetApp.openById(sheetId.trim());
    } else {
      spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    }
    
    const sheet = spreadsheet.getSheets()[0];
    const data = sheet.getDataRange().getValues();
    const dataWithoutHeader = data.length > 1 ? data.slice(1) : [];
    
    return {
      success: true,
      count: dataWithoutHeader.length,
      sheetName: sheet.getName(),
      message: 'เชื่อมต่อกับ Google Sheets สำเร็จ'
    };
    
  } catch (error) {
    return {
      success: false,
      error: error.toString(),
      message: 'ไม่สามารถเชื่อมต่อกับ Google Sheets ได้'
    };
  }
}

function getAllKPIData() {
  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = spreadsheet.getSheets()[0];
    const data = sheet.getDataRange().getValues();
    
    return {
      success: true,
      data: data,
      count: data.length,
      exportedAt: new Date().toLocaleString()
    };
    
  } catch (error) {
    return {
      success: false,
      error: error.toString()
    };
  }
}
function getUsersData() {
  try {
    // ตัวอย่างข้อมูลผู้ใช้ (สามารถเปลี่ยนเป็นอ่านจาก Google Sheets ได้)
    const users = [
      {
        id: '1',
        name: 'John',
        lastName: 'Doe',
        email: 'john.doe@company.com',
        position: 'KPI Manager',
        role: 'admin',
        isActive: true
      },
      {
        id: '2', 
        name: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@company.com',
        position: 'Project Manager',
        role: 'manager',
        isActive: true
      },
      {
        id: '3',
        name: 'Bob',
        lastName: 'Johnson',
        email: 'bob.johnson@company.com',
        position: 'Team Member',
        role: 'user',
        isActive: false
      }
    ];
    
    return {
      success: true,
      data: users,
      count: users.length
    };
    
  } catch (error) {
    return {
      success: false,
      error: error.toString()
    };
  }
}

function addUser(userData) {
  try {
    // เพิ่ม logic การบันทึกผู้ใช้ใหม่
    // สามารถบันทึกลง Google Sheets ได้
    return {
      success: true,
      message: 'เพิ่มผู้ใช้เรียบร้อยแล้ว',
      userId: 'new-user-id'
    };
  } catch (error) {
    return {
      success: false,
      error: error.toString()
    };
  }
}

function deleteUser(userId) {
  try {
    // เพิ่ม logic การลบผู้ใช้
    return {
      success: true,
      message: 'ลบผู้ใช้เรียบร้อยแล้ว'
    };
  } catch (error) {
    return {
      success: false,
      error: error.toString()
    };
  }
}
// เพิ่มฟังก์ชันเหล่านี้ในไฟล์ .gs

function getMembersData() {
  try {
    // ข้อมูลสมาชิกตัวอย่าง
    const members = [
      {
        id: '1',
        name: 'John',
        lastName: 'Doe',
        email: 'john.doe@company.com',
        position: 'KPI Manager',
        department: 'IT',
        role: 'admin',
        startDate: '2023-01-15',
        isActive: true
      },
      {
        id: '2', 
        name: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@company.com',
        position: 'Project Manager',
        department: 'IT',
        role: 'manager',
        startDate: '2023-02-20',
        isActive: true
      },
      {
        id: '3',
        name: 'Bob',
        lastName: 'Johnson',
        email: 'bob.johnson@company.com',
        position: 'Developer',
        department: 'IT',
        role: 'member',
        startDate: '2023-03-10',
        isActive: true
      },
      {
        id: '4',
        name: 'Alice',
        lastName: 'Brown',
        email: 'alice.brown@company.com',
        position: 'HR Manager',
        department: 'HR',
        role: 'manager',
        startDate: '2023-01-08',
        isActive: false
      }
    ];
    
    return {
      success: true,
      data: members,
      count: members.length
    };
    
  } catch (error) {
    return {
      success: false,
      error: error.toString()
    };
  }
}

function addMember(memberData) {
  try {
    // เพิ่ม logic การบันทึกสมาชิกใหม่
    // สามารถบันทึกลง Google Sheets ได้
    return {
      success: true,
      message: 'เพิ่มสมาชิกเรียบร้อยแล้ว',
      memberId: 'new-member-id'
    };
  } catch (error) {
    return {
      success: false,
      error: error.toString()
    };
  }
}

function toggleMemberStatus(memberId, isActive) {
  try {
    // เพิ่ม logic การเปลี่ยนสถานะสมาชิก
    return {
      success: true,
      message: `เปลี่ยนสถานะสมาชิกเป็น ${isActive ? 'Active' : 'Inactive'} เรียบร้อยแล้ว`
    };
  } catch (error) {
    return {
      success: false,
      error: error.toString()
    };
  }
}

function deleteMember(memberId) {
  try {
    // เพิ่ม logic การลบสมาชิก
    return {
      success: true,
      message: 'ลบสมาชิกเรียบร้อยแล้ว'
    };
  } catch (error) {
    return {
      success: false,
      error: error.toString()
    };
  }
}
// เพิ่มฟังก์ชันจัดการ Authentication
// ฟังก์ชันล็อกอินที่อ่านจาก Sheet users
// แก้ไขฟังก์ชัน loginUser ให้แน่ใจว่าไม่มี error
function loginUser(email, password) {
  try {
    console.log('Attempting login for:', email);
    
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const userSheet = spreadsheet.getSheetByName('users');
    
    if (!userSheet) {
      console.error('Users sheet not found');
      return {
        success: false,
        error: 'ไม่พบ Sheet users'
      };
    }
    
    const userData = userSheet.getDataRange().getValues();
    const headers = userData[0];
    console.log('Headers:', headers);
    
    // Map ข้อมูล users
    const users = userData.slice(1).map(row => {
      const user = {};
      headers.forEach((header, index) => {
        user[header] = row[index];
      });
      return user;
    });
    
    console.log('Total users:', users.length);
    
    // ค้นหาผู้ใช้
    const user = users.find(u => {
      const emailMatch = u.email === email;
      const passwordMatch = u.password === String(password);
      const isActive = u.isActive === true || u.isActive === 'TRUE';
      
      console.log('Checking user:', u.email, 'Active:', isActive);
      console.log('Email match:', emailMatch, 'Password match:', passwordMatch);
      
      return emailMatch && passwordMatch && isActive;
    });
    
    if (user) {
      console.log('User found:', user.name);
      
      // สร้าง session
      const userSession = {
        userId: user.id,
        email: user.email,
        name: user.name,
        lastName: user.lastName,
        role: user.role,
        position: user.position,
        loginTime: new Date().toISOString()
      };
      
      // บันทึก session
      PropertiesService.getScriptProperties().setProperty('userSession', JSON.stringify(userSession));
      console.log('Session saved successfully');
      
      return {
        success: true,
        user: userSession,
        message: 'ล็อกอินสำเร็จ'
      };
    } else {
      console.log('User not found or invalid credentials');
      return {
        success: false,
        error: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง'
      };
    }
  } catch (error) {
    console.error('Login error:', error);
    return {
      success: false,
      error: error.toString()
    };
  }
}

// ฟังก์ชันตรวจสอบสิทธิ์สำหรับหน้าเฉพาะ
function checkPagePermission(pageName) {
  const userResult = getCurrentUser();
  
  if (!userResult.success) {
    return {
      success: false,
      error: 'กรุณาล็อกอินก่อน',
      requireLogin: true
    };
  }
  
  const user = userResult.user;
  
  // ตรวจสอบสิทธิ์ตามหน้า
  switch(pageName) {
    case 'members':
    case 'settings':
      if (user.role !== 'admin') {
        return {
          success: false,
          error: 'ไม่มีสิทธิ์เข้าถึงหน้านี้ (Admin เท่านั้น)',
          requireLogin: false
        };
      }
      break;
    case 'profile':
      // Profile เข้าถึงได้ทุกคนที่ล็อกอิน
      break;
    default:
      // หน้าอื่นๆ เข้าถึงได้เลย
      return { success: true, user: user };
  }
  
  return { success: true, user: user };
}


// ฟังก์ชันตรวจสอบ session
function getCurrentUser() {
  try {
    console.log('Getting current user...');
    const userSession = PropertiesService.getScriptProperties().getProperty('userSession');
    console.log('Raw session data:', userSession);
    
    if (userSession) {
      const user = JSON.parse(userSession);
      console.log('Parsed user:', user);
      return {
        success: true,
        user: user
      };
    } else {
      console.log('No user session found');
      return {
        success: false,
        error: 'ไม่ได้ล็อกอิน'
      };
    }
  } catch (error) {
    console.error('Error getting current user:', error);
    return {
      success: false,
      error: error.toString()
    };
  }
}

// ฟังก์ชันล็อกเอ้าท์
function logoutUser() {
  try {
    PropertiesService.getScriptProperties().deleteProperty('userSession');
    return {
      success: true,
      message: 'ล็อกเอ้าท์สำเร็จ'
    };
  } catch (error) {
    return {
      success: false,
      error: error.toString()
    };
  }
}

// ฟังก์ชันตรวจสอบสิทธิ์การเข้าถึง
function checkPermission(requiredRole = null) {
  const userResult = getCurrentUser();
  if (!userResult.success) {
    return {
      success: false,
      error: 'กรุณาล็อกอินก่อน'
    };
  }
  
  if (requiredRole && userResult.user.role !== requiredRole) {
    return {
      success: false,
      error: 'ไม่มีสิทธิ์เข้าถึงหน้านี้'
    };
  }
  
  return {
    success: true,
    user: userResult.user
  };
}
// ฟังก์ชันสมัครสมาชิกใหม่
function registerUser(userData) {
  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const userSheet = spreadsheet.getSheetByName('users');
    
    if (!userSheet) {
      return {
        success: false,
        error: 'ไม่พบ Sheet users'
      };
    }
    
    // อ่านข้อมูลปัจจุบัน
    const userDataRange = userSheet.getDataRange();
    const users = userDataRange.getValues();
    const headers = users[0];
    
    // ตรวจสอบอีเมลซ้ำ
    const emailIndex = headers.indexOf('email');
    const existingEmails = users.slice(1).map(row => row[emailIndex]);
    
    if (existingEmails.includes(userData.email)) {
      return {
        success: false,
        error: 'อีเมลนี้มีผู้ใช้งานแล้ว'
      };
    }
    
    // สร้าง ID ใหม่
    const lastId = users.length > 1 ? Math.max(...users.slice(1).map(row => parseInt(row[0]) || 0)) : 0;
    const newId = lastId + 1;
    
    // เตรียมข้อมูลใหม่
    const newUser = [
      newId,                    // id
      userData.name,           // name
      userData.lastName,       // lastName
      userData.email,          // email
      userData.position || '', // position
      'user',                  // role (กำหนดเป็น user โดยอัตโนมัติ)
      true,                    // isActive
      userData.password        // password
    ];
    
    // เพิ่มข้อมูลใหม่ลง Sheet
    userSheet.appendRow(newUser);
    
    return {
      success: true,
      message: 'สมัครสมาชิกสำเร็จ! คุณสามารถล็อกอินได้เลย',
      userId: newId
    };
    
  } catch (error) {
    return {
      success: false,
      error: error.toString()
    };
  }
}

// ฟังก์ชันดึงข้อมูลสมาชิกทั้งหมด
// แก้ไขฟังก์ชัน getAllUsers ใน Code.gs
function getAllUsers() {
  try {
    console.log('Getting all users...');
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const userSheet = spreadsheet.getSheetByName('users');
    
    if (!userSheet) {
      console.error('Users sheet not found');
      return {
        success: false,
        error: 'ไม่พบ Sheet users'
      };
    }
    
    const userData = userSheet.getDataRange().getValues();
    console.log('Raw user data:', userData);
    
    if (userData.length <= 1) {
      console.log('No user data found');
      return {
        success: true,
        data: [],
        count: 0
      };
    }
    
    const headers = userData[0];
    console.log('Headers:', headers);
    
    const users = userData.slice(1).map((row, index) => {
      const user = {};
      headers.forEach((header, colIndex) => {
        user[header] = row[colIndex];
      });
      console.log(`User ${index + 1}:`, user);
      return user;
    });
    
    console.log('Processed users:', users);
    
    return {
      success: true,
      data: users,
      count: users.length,
      headers: headers
    };
    
  } catch (error) {
    console.error('Error in getAllUsers:', error);
    return {
      success: false,
      error: error.toString()
    };
  }
}
// เพิ่มฟังก์ชันอัพเดทโปรไฟล์
function updateUserProfile(userData) {
  try {
    const userResult = getCurrentUser();
    if (!userResult.success) {
      return { success: false, error: 'กรุณาล็อกอินก่อน' };
    }
    
    const currentUser = userResult.user;
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const userSheet = spreadsheet.getSheetByName('users');
    
    const userDataRange = userSheet.getDataRange();
    const users = userDataRange.getValues();
    const headers = users[0];
    
    // หาแถวของผู้ใช้ปัจจุบัน
    const emailIndex = headers.indexOf('email');
    const rowIndex = users.findIndex(row => row[emailIndex] === currentUser.email);
    
    if (rowIndex !== -1) {
      // อัพเดทข้อมูล
      const nameIndex = headers.indexOf('name');
      const lastNameIndex = headers.indexOf('lastName');
      const positionIndex = headers.indexOf('position');
      
      userSheet.getRange(rowIndex + 1, nameIndex + 1).setValue(userData.name);
      userSheet.getRange(rowIndex + 1, lastNameIndex + 1).setValue(userData.lastName);
      userSheet.getRange(rowIndex + 1, positionIndex + 1).setValue(userData.position);
      
      // อัพเดท session
      const updatedSession = {
        ...currentUser,
        name: userData.name,
        lastName: userData.lastName,
        position: userData.position
      };
      
      PropertiesService.getScriptProperties().setProperty('userSession', JSON.stringify(updatedSession));
      
      return {
        success: true,
        message: 'อัพเดทโปรไฟล์เรียบร้อยแล้ว',
        user: updatedSession
      };
    } else {
      return { success: false, error: 'ไม่พบข้อมูลผู้ใช้' };
    }
    
  } catch (error) {
    return { success: false, error: error.toString() };
  }
}
// เพิ่มใน Code.gs
function updateUserData(userId, userData) {
  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const userSheet = spreadsheet.getSheetByName('users');
    
    const userDataRange = userSheet.getDataRange();
    const users = userDataRange.getValues();
    const headers = users[0];
    
    // หาแถวของผู้ใช้
    const idIndex = headers.indexOf('id');
    const rowIndex = users.findIndex(row => String(row[idIndex]) === String(userId));
    
    if (rowIndex !== -1) {
      // อัพเดทข้อมูล
      const nameIndex = headers.indexOf('name');
      const lastNameIndex = headers.indexOf('lastName');
      const emailIndex = headers.indexOf('email');
      const positionIndex = headers.indexOf('position');
      const roleIndex = headers.indexOf('role');
      const isActiveIndex = headers.indexOf('isActive');
      
      userSheet.getRange(rowIndex + 1, nameIndex + 1).setValue(userData.name);
      userSheet.getRange(rowIndex + 1, lastNameIndex + 1).setValue(userData.lastName);
      userSheet.getRange(rowIndex + 1, emailIndex + 1).setValue(userData.email);
      userSheet.getRange(rowIndex + 1, positionIndex + 1).setValue(userData.position);
      userSheet.getRange(rowIndex + 1, roleIndex + 1).setValue(userData.role);
      userSheet.getRange(rowIndex + 1, isActiveIndex + 1).setValue(userData.status === 'active');
      
      // รีเซ็ตรหัสผ่านถ้าต้องการ
      if (userData.resetPassword) {
        const passwordIndex = headers.indexOf('password');
        userSheet.getRange(rowIndex + 1, passwordIndex + 1).setValue('123456');
      }
      
      return {
        success: true,
        message: 'อัพเดทข้อมูลผู้ใช้เรียบร้อยแล้ว'
      };
    } else {
      return { success: false, error: 'ไม่พบข้อมูลผู้ใช้' };
    }
    
  } catch (error) {
    return { success: false, error: error.toString() };
  }
}
// เพิ่มฟังก์ชันอัพเดท KPI ใน Code.gs
function updateKPI(kpiId, field, newValue, userEmail) {
  try {
    console.log('Updating KPI:', { kpiId, field, newValue, userEmail });
    
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = spreadsheet.getSheets()[0];
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    
    // ตรวจสอบว่า user มีสิทธิ์แก้ไขหรือไม่
    const permissionResult = checkKPIEditPermission(kpiId, userEmail, field);
    if (!permissionResult.success) {
      return permissionResult;
    }
    
    // หาแถวของ KPI
    const idIndex = headers.indexOf('Id');
    const rowIndex = data.findIndex(row => String(row[idIndex]) === String(kpiId));
    
    if (rowIndex === -1) {
      return {
        success: false,
        error: 'ไม่พบ KPI ที่ต้องการแก้ไข'
      };
    }
    
    // Map field names to column indices
    const fieldMap = {
      'CurrentValue': headers.indexOf('CurrentValue'),
      'Target': headers.indexOf('Target'),
      'Status': headers.indexOf('Status')
    };
    
    const columnIndex = fieldMap[field];
    if (columnIndex === -1) {
      return {
        success: false,
        error: 'ฟิลด์ไม่ถูกต้อง'
      };
    }
    
    // อัพเดทค่า
    sheet.getRange(rowIndex + 1, columnIndex + 1).setValue(newValue);
    
    // บันทึกประวัติการแก้ไข (optional)
    const timestamp = new Date().toISOString();
    console.log(`KPI ${kpiId} updated: ${field} = ${newValue} by ${userEmail}`);
    
    return {
      success: true,
      message: 'อัพเดทข้อมูลเรียบร้อยแล้ว',
      kpiId: kpiId,
      field: field,
      newValue: newValue
    };
    
  } catch (error) {
    console.error('Update KPI error:', error);
    return {
      success: false,
      error: error.toString()
    };
  }
}

// ฟังก์ชันตรวจสอบสิทธิ์การแก้ไข KPI
function checkKPIEditPermission(kpiId, userEmail, field) {
  try {
    // ดึงข้อมูลผู้ใช้ปัจจุบัน
    const userResult = getCurrentUser();
    if (!userResult.success) {
      return { success: false, error: 'กรุณาล็อกอินก่อน' };
    }
    
    const user = userResult.user;
    
    // Admin แก้ไขได้ทุกอย่าง
    if (user.role === 'admin') {
      return { success: true };
    }
    
    // Manager แก้ไข CurrentValue และ Status ได้ทุก KPI
    if (user.role === 'manager') {
      if (field === 'CurrentValue' || field === 'Status') {
        return { success: true };
      }
      return { 
        success: false, 
        error: 'Manager สามารถแก้ไขเฉพาะ Current Value และ Status เท่านั้น' 
      };
    }
    
    // User - ต้องดึงข้อมูล KPI เพื่อตรวจสอบ ResponsibleUser
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = spreadsheet.getSheets()[0];
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    
    const idIndex = headers.indexOf('Id');
    const responsibleUserIndex = headers.indexOf('ResponsibleUser');
    
    const kpiRow = data.find(row => String(row[idIndex]) === String(kpiId));
    if (!kpiRow) {
      return { success: false, error: 'ไม่พบ KPI' };
    }
    
    const responsibleUser = kpiRow[responsibleUserIndex];
    
    // User แก้ไขได้เฉพาะ KPI ของตัวเองและเฉพาะ CurrentValue
    if (user.role === 'user') {
      if (responsibleUser === user.email) {
        if (field === 'CurrentValue') {
          return { success: true };
        } else {
          return { 
            success: false, 
            error: 'User สามารถแก้ไขเฉพาะ Current Value เท่านั้น' 
          };
        }
      } else {
        return { 
          success: false, 
          error: 'ไม่มีสิทธิ์แก้ไข KPI นี้ (ไม่ใช่ผู้รับผิดชอบ)' 
        };
      }
    }
    
    return { success: false, error: 'ไม่มีสิทธิ์แก้ไข' };
    
  } catch (error) {
    return { success: false, error: error.toString() };
  }
}