import "dotenv/config";
import { DataSource } from "typeorm";
import { FileDeletionEntity } from "./storage/file-deletion/entities/file-deletion.entity";
import { IdempotencyKeyEntity } from "./common/idempotency/entities/idempotency-key.entity";
import { RefreshTokenEntity } from "./auth/authentication/entities/refresh-token.entity";
import { PasswordResetTokenEntity } from "./auth/authentication/entities/password-reset-token.entity";
import { UserEntity } from "./features/user/entities/user.entity";
import { RoleEntity } from "./features/user/entities/role.entity";
import { DivisionEntity } from "./features/user/entities/division.entity";
import { NotificationEntity } from "./features/notification/entities/notification.entity";
import { NotificationOnReadEntity } from "./features/notification/entities/notification-on-read.entity";
import { UserPermissionsEntity } from "./features/permissions/entities/user-permissions-entity";
import { UserManagementPermissionsEntity } from "./features/permissions/entities/user-management-permissions-entity";
import { DocumentAuditEntity } from "./features/document/audit/entity/document-audit.entity";
import { ExtractedDocumentQueueEntity } from "./features/document/extracted-document-queue/entities/extracted-document-queue.entity";
import { InvalidationResponseEntity } from "./features/document/extracted-document-queue/entities/invalidation-response.entity";
import { DocumentTrackingTokenEntity } from "./features/document/document-file/entities/document-tracking-token-entity";
import { DocumentFileEntity } from "./features/document/document-file/entities/document-file.entity";
import { OutgoingDocumentEntity } from "./features/document/outgoing/entities/outgoing-document-entity";
import { IncomingDocumentEntity } from "./features/document/incoming/entities/incoming-document-entity";
import { IncomingDocumentAssignmentCountEntity } from "./features/document/incoming/entities/incoming-document-assignment-count.entity";
import { IncomingDocumentAssignmentEntity } from "./features/document/incoming/entities/incoming-document-assignment.entity";
import { IncomingDocumentStatusHistoryEntity } from "./features/document/incoming/entities/incoming-document-status-history-entity";
import { IncomingDocumentActivityEntity } from "./features/document/incoming/entities/incoming-document-activity.entity";
import { IncomingDocumentRoutingEntity } from "./features/document/incoming/entities/incoming-document-routing.entity";
import { IncomingDocumentRoutingAssignmentCounterEntity } from "./features/document/incoming/entities/incoming-document-routing-assignment-counter.entity";

export default new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,

  entities: [
    FileDeletionEntity,
    IdempotencyKeyEntity,
    RefreshTokenEntity,
    PasswordResetTokenEntity,
    UserEntity,
    RoleEntity,
    DivisionEntity,
    NotificationEntity,
    NotificationOnReadEntity,
    UserPermissionsEntity,
    UserManagementPermissionsEntity,
    DocumentAuditEntity,
    ExtractedDocumentQueueEntity,
    InvalidationResponseEntity,
    DocumentTrackingTokenEntity,
    DocumentFileEntity,
    OutgoingDocumentEntity,
    IncomingDocumentEntity,
    IncomingDocumentAssignmentCountEntity,
    IncomingDocumentAssignmentEntity,
    IncomingDocumentStatusHistoryEntity,
    IncomingDocumentActivityEntity,
    IncomingDocumentRoutingEntity,
    IncomingDocumentRoutingAssignmentCounterEntity,
  ],

  migrations: ["src/migrations/*.ts"],
});
