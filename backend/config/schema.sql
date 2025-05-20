Enum "enum_AuditLogs_action" {
  "INSERT"
  "UPDATE"
  "DELETE"
}

Enum "enum_ParkingSlots_status" {
  "available"
  "occupied"
  "reserved"
  "maintenance"
}

Enum "enum_Reservations_status" {
  "pending"
  "active"
  "revoked"
  "cancelled"
}

Table "Users" {
  "id" int4 [pk, not null, increment]
  "username" varchar(255) [unique, not null]
  "email" varchar(255) [unique, not null]
  "password" varchar(255) [not null]
  "firstName" varchar(255)
  "lastName" varchar(255)
  "phoneNumber" varchar(255)
  "role" varchar(255) [default: 'user']
  "isVerified" bool [default: false]
  "lastLogin" timestamptz
  "profileImage" varchar(255)
  "createdAt" timestamptz [not null]
  "updatedAt" timestamptz [not null]
}

Table "VerificationTokens" {
  "id" int4 [pk, not null, increment]
  "userId" int4 [not null]
  "token" varchar(255) [unique, not null]
  "expiresAt" timestamptz [not null]
  "createdAt" timestamptz [not null]
  "updatedAt" timestamptz [not null]
}

Table "ParkingSlots" {
  "id" int4 [pk, not null, increment]
  "slotNumber" varchar(255) [unique, not null]
  "floor" varchar(255)
  "type" varchar(255)
  "status" enum_ParkingSlots_status [not null, default: 'available']
  "isOccupied" bool [default: false]
  "reservedBy" int4
  "createdAt" timestamptz [not null]
  "updatedAt" timestamptz [not null]
  "fee" float8
}

Table "Vehicles" {
  "id" int4 [pk, not null, increment]
  "userId" int4 [not null]
  "licensePlate" varchar(255) [unique, not null]
  "type" varchar(255) [not null]
  "brand" varchar(255)
  "model" varchar(255) [not null]
  "color" varchar(255)
  "createdAt" timestamptz [not null]
  "updatedAt" timestamptz [not null]
}

Table "Reservations" {
  "id" int4 [pk, not null, increment]
  "userId" int4 [not null]
  "slotId" int4 [not null]
  "startTime" timestamptz [not null]
  "endTime" timestamptz [not null]
  "status" enum_Reservations_status [not null, default: 'pending']
  "vehicleId" int4 [not null]
  "createdAt" timestamptz [not null]
  "updatedAt" timestamptz [not null]
}

Table "Notifications" {
  "id" int4 [pk, not null, increment]
  "userId" int4 [not null]
  "message" varchar(255) [not null]
  "type" varchar(255) [not null, default: 'general']
  "isRead" bool [default: false]
  "createdAt" timestamptz [not null]
  "updatedAt" timestamptz [not null]
}

Table "Otps" {
  "id" int4 [pk, not null, increment]
  "code" varchar(255) [not null]
  "userId" int4 [not null]
  "expiresAt" timestamptz [not null]
  "createdAt" timestamptz [not null]
  "updatedAt" timestamptz [not null]
}

Table "Payments" {
  "id" int4 [pk, not null, increment]
  "userId" int4 [not null]
  "reservationId" int4 [not null]
  "amount" float8 [not null]
  "status" varchar(255) [not null]
  "paymentDate" timestamptz [not null]
  "createdAt" timestamptz [not null]
  "updatedAt" timestamptz [not null]
}

Table "AuditLogs" {
  "id" int4 [pk, not null, increment]
  "tableName" varchar(255) [not null]
  "recordId" int4 [not null]
  "action" enum_AuditLogs_action [not null]
  "oldData" json
  "newData" json
  "userId" int4
  "timestamp" timestamptz
  "createdAt" timestamptz [not null]
  "updatedAt" timestamptz [not null]
}

Ref "Notifications_userId_fkey":"Users"."id" < "Notifications"."userId" [update: cascade, delete: cascade]

Ref "Reservations_slotId_fkey":"ParkingSlots"."id" < "Reservations"."slotId" [update: cascade, delete: cascade]

Ref "Reservations_userId_fkey":"Users"."id" < "Reservations"."userId" [update: cascade, delete: cascade]

Ref "Reservations_vehicleId_fkey":"Vehicles"."id" < "Reservations"."vehicleId" [update: cascade, delete: cascade]

Ref "Vehicles_userId_fkey":"Users"."id" < "Vehicles"."userId" [update: cascade, delete: cascade]

Ref "VerificationTokens_userId_fkey":"Users"."id" < "VerificationTokens"."userId" [update: cascade, delete: cascade]
