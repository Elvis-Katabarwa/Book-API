import prisma from "../prisma/prisma_client.js";

export const getAllBooks = async (_req, res) => {
  try {
    const books = await prisma.book.findMany();

    res.status(200).json({
      success: true,
      message: "Successfully retrieved the books.",
      data: books,
    });
  } catch (err) {
    console.error("Failed to fetch books ", err.message);
    res.status(err.status || 500).json({
      success: false,
      message: "Internal server error. Please try again",
    });
  }
};
export const getSingleBook = async (req, res) => {
  const { id } = req.params;

  try {
    const book = await prisma.book.findFirstOrThrow({ where: { id: +id } });

    res.status(200).json({
      success: true,
      message: "Successfully retrieved the book.",
      data: book,
    });
  } catch (err) {
    console.error("Failed to fetch the book ", err.message);
    res.status(err.status || 500).json({
      success: false,
      message: "Internal server error. Please try again",
    });
  }
};
export const createBooks = async (req, res) => {
  const body = req.body;

  try {
    const book = await prisma.book.create({
      data: body,
    });

    res.status(201).json({
      success: true,
      message: "Successfully created the book.",
      data: book,
    });
  } catch (err) {
    console.error("Failed to create the book", err.message);
    res.status(err.status || 500).json({
      success: false,
      message: "Internal server error. Please try again",
    });
  }
};
export const updateBooks = async (req, res) => {
  const body = req.body;
  const { id } = req.params;

  try {
    const book = await prisma.book.update({
      where: { id: +id },
      data: body,
    });

    res.status(200).json({
      success: true,
      message: "Successfully updated the book.",
      data: book,
    });
  } catch (err) {
    console.error("Failed to update the book ", err.message);
    res.status(err.status || 500).json({
      success: false,
      message: "Internal server error. Please try again",
    });
  }
};
export const deleteBooks = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.book.delete({
      where: { id: +id },
    });

    res.status(204).json({
      success: true,
      message: "Successfully deleted the book",
    });
  } catch (err) {
    console.error("Failed to delete the book ", err.message);
    res.status(err.status || 500).json({
      success: false,
      message: "Internal server error. Please try again",
    });
  }
};
