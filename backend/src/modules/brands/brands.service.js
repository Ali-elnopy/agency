
import bcrypt from 'bcryptjs';

import { BrandsModel } from './brands.model.js';
import { ApiError } from '../../utils/ApiError.js';
import { generateTemporaryPassword } from '../../utils/password.js';

const BRAND_STATUSES = new Set([
  'active',
  'paused',
  'archived',
]);

function getRole(user) {
  return typeof user?.role === 'string'
    ? user.role
    : user?.role?.name;
}

async function validateTeam(teamId) {
  if (teamId == null) return;

  const team = await BrandsModel.findTeamById(teamId);

  if (!team) {
    throw new ApiError(400, 'Selected team does not exist');
  }

  if (!team.isActive) {
    throw new ApiError(400, 'Selected team is inactive');
  }
}

async function validateAccountManager(accountManagerId) {
  if (accountManagerId == null) return;

  const accountManager =
    await BrandsModel.findAccountManagerById(accountManagerId);

  if (!accountManager) {
    throw new ApiError(400, 'Selected account manager does not exist');
  }

  if (!accountManager.isActive) {
    throw new ApiError(400, 'Selected account manager is inactive');
  }

  if (accountManager.role?.name !== 'ACCOUNT_MANAGER') {
    throw new ApiError(
      400,
      'Selected user must have the ACCOUNT_MANAGER role',
    );
  }
}

function parseBrandId(value) {
  const id = Number(value);

  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new ApiError(400, 'Brand id must be a positive integer');
  }

  return id;
}

async function getBrandOrThrow(idValue) {
  const id = parseBrandId(idValue);
  const brand = await BrandsModel.findById(id);

  if (!brand) {
    throw new ApiError(404, 'Brand not found');
  }

  return brand;
}

// Determines which brands the authenticated user can access.
function getBrandAccessWhere(user) {
  const role = getRole(user);

  // Admin can access all brands.
  if (role === 'ADMIN') {
    return {};
  }

  // Account Manager can access assigned brands only.
  if (role === 'ACCOUNT_MANAGER') {
    return {
      accountManagerId: user.id,
    };
  }

  // Content Creator retains the existing team-based access rule.
  if (
    role === 'EMPLOYEE' &&
    user?.jobTitle?.name === 'Content Creator'
  ) {
    return {
      team: {
        is: {
          memberships: {
            some: {
              userId: user.id,
            },
          },
        },
      },
    };
  }

  // Creative users can access brands belonging to their teams only.
  if (role === 'CREATIVE') {
    return {
      team: {
        is: {
          memberships: {
            some: {
              userId: user.id,
            },
          },
        },
      },
    };
  }

  // Client can access their own brand only.
  if (role === 'CLIENT') {
    return {
      clientId: user.id,
    };
  }

  throw new ApiError(403, 'You are not authorized to access brands');
}

async function getAccessibleBrandOrThrow(idValue, user) {
  const id = parseBrandId(idValue);
  const role = getRole(user);
  const accessWhere = getBrandAccessWhere(user);

  const brand =
    role === 'ADMIN'
      ? await BrandsModel.findById(id)
      : await BrandsModel.findAccessibleById(id, accessWhere);

  if (!brand) {
    throw new ApiError(404, 'Brand not found');
  }

  return brand;
}

function mapPrismaError(error) {
  if (error?.code === 'P2002') {
    throw new ApiError(409, 'A user with this email already exists');
  }

  if (error?.code === 'P2003' || error?.code === 'P2014') {
    throw new ApiError(
      400,
      'Invalid team, account manager, creator, or client reference',
    );
  }

  if (error?.code === 'CLIENT_ROLE_MISSING') {
    throw new ApiError(
      500,
      'CLIENT role is missing. Configure the role before creating clients.',
    );
  }

  throw error;
}

export const BrandsService = {
  async createBrand(input, adminId) {
    const duplicate = await BrandsModel.findByNameInsensitive(input.name);
    if (duplicate) {
      throw new ApiError(409, 'A brand with this name already exists');
    }

    await validateTeam(input.teamId);
    await validateAccountManager(input.accountManagerId);

    const clientRole = await BrandsModel.findRoleByName('CLIENT');

    if (!clientRole) {
      throw new ApiError(500, 'CLIENT role is not configured');
    }

    const temporaryPassword = generateTemporaryPassword();
    const passwordHash = await bcrypt.hash(temporaryPassword, 12);

    const brandData = {
      name: input.name,
      industry: input.industry ?? null,
      websiteUrl: input.websiteUrl ?? null,
      description: input.description ?? null,
      status: input.status
        ? String(input.status).toLowerCase()
        : 'active',
      teamId: input.teamId ?? null,
      accountManagerId: input.accountManagerId ?? null,
      createdBy: adminId,
    };

    const clientData = {
      fullName: input.client.fullName,
      email: input.client.email,
      phone: input.client.phone ?? null,
      passwordHash,
      roleId: clientRole.id,
    };

    try {
      const brand = await BrandsModel.createWithClient(
        brandData,
        clientData,
      );

      return {
        brand,
        temporaryPassword,
      };
    } catch (error) {
      mapPrismaError(error);
    }
  },

  async listBrands(filters = {}, user) {
    const accessWhere = getBrandAccessWhere(user);

    return BrandsModel.list({
      ...filters,
      accessWhere,
    });
  },

  async getBrand(id, user) {
    return getAccessibleBrandOrThrow(id, user);
  },

  async updateBrand(idValue, input) {
    const brand = await getBrandOrThrow(idValue);

    const lowerStatus =
      input.status !== undefined
        ? String(input.status).toLowerCase()
        : undefined;

    if (
      lowerStatus !== undefined &&
      !BRAND_STATUSES.has(lowerStatus)
    ) {
      throw new ApiError(400, 'Invalid brand status');
    }

    if (input.name !== undefined) {
      const duplicate = await BrandsModel.findByNameInsensitive(
        input.name,
        brand.id,
      );
      if (duplicate) {
        throw new ApiError(409, 'A brand with this name already exists');
      }
    }

    if (input.teamId !== undefined) {
      await validateTeam(input.teamId);
    }

    if (input.accountManagerId !== undefined) {
      await validateAccountManager(input.accountManagerId);
    }

    const data = {};

    for (const key of [
      'name',
      'industry',
      'websiteUrl',
      'description',
      'teamId',
      'accountManagerId',
    ]) {
      if (input[key] !== undefined) {
        data[key] = input[key];
      }
    }

    if (lowerStatus !== undefined) {
      data.status = lowerStatus;
    }

    try {
      return await BrandsModel.update(brand.id, data);
    } catch (error) {
      mapPrismaError(error);
    }
  },

  async deleteBrand(idValue) {
    const brand = await getBrandOrThrow(idValue);
    return BrandsModel.remove(brand.id);
  },
};
