export enum ErrorResponseCodesEnum {
  // JSON-RPC standart xatoliklari
  ParseError = -32700, // JSON parse xatosi
  InvalidRequest = -32600, // Noto'g'ri so'rov
  MethodNotFound = -32601, // Metod topilmadi
  InvalidParams = -32602, // Noto'g'ri parametrlar
  InternalError = -32603, // Ichki xato

  // Zabbix API xatoliklari
  ApplicationError = -32500, // Ilova xatosi
  SystemError = -32400, // Tizim xatosi
  AuthenticationError = -1, // Autentifikatsiya xatosi (masalan, noto'g'ri login/parol)
  PermissionDenied = -2, // Ruxsat rad etildi
  InvalidInput = -3, // Noto'g'ri kiritish
  ResourceNotFound = -4, // Resurs topilmadi
  ResourceConflict = -5, // Resurslar to'qnashuvi (masalan, bir xil nomdagi obyekt mavjud)
  TimeoutError = -6, // So'rov vaqti tugadi
  DatabaseError = -7, // Ma'lumotlar bazasi xatosi
  ConfigurationError = -8, // Konfiguratsiya xatosi
  NetworkError = -9, // Tarmoq xatosi
  UnknownError = -9999 // Noma'lum xato
}

export enum ErrorResponseMessagesEnum {
  relogin = 'Session terminated, re-login, please.'
}
