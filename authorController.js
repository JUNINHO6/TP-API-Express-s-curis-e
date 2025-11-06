import prisma from '../config/database.js';
import { validationResult } from 'express-validator';

export async function getAllAuthors(req, res, next) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const search = req.query.q || '';
    const sortBy = req.query.sortBy || 'lastName';
    const sortOrder = req.query.sortOrder || 'asc';

    const where = {};
    
    if (search) {
      where.OR = [
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { biography: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [authors, total] = await Promise.all([
      prisma.author.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        include: {
          _count: {
            select: {
              books: true,
            },
          },
        },
      }),
      prisma.author.count({ where }),
    ]);

    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: authors,
    });
  } catch (error) {
    next(error);
  }
}

export async function getAuthorById(req, res, next) {
  try {
    const { id } = req.params;

    const author = await prisma.author.findUnique({
      where: { id },
      include: {
        books: {
          include: {
            _count: {
              select: {
                reviews: true,
              },
            },
          },
        },
      },
    });

    if (!author) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Author not found.',
      });
    }

    res.json(author);
  } catch (error) {
    next(error);
  }
}

export async function createAuthor(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({
        error: 'Validation error',
        message: 'Invalid input data',
        details: errors.array(),
      });
    }

    const author = await prisma.author.create({
      data: req.body,
    });

    res.status(201).json({
      message: 'Author created successfully',
      author,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateAuthor(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({
        error: 'Validation error',
        message: 'Invalid input data',
        details: errors.array(),
      });
    }

    const { id } = req.params;

    const author = await prisma.author.update({
      where: { id },
      data: req.body,
    });

    res.json({
      message: 'Author updated successfully',
      author,
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        error: 'Not found',
        message: 'Author not found.',
      });
    }
    next(error);
  }
}

export async function deleteAuthor(req, res, next) {
  try {
    const { id } = req.params;

    await prisma.author.delete({
      where: { id },
    });

    res.status(204).send();
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        error: 'Not found',
        message: 'Author not found.',
      });
    }
    next(error);
  }
}


