import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getManager = async (req: Request, res: Response): Promise<void> => {
  try {
    const { cognitoId } = req.params;

    if (!cognitoId) {
      res.status(400).json({ message: "cognitoId is required" });
      return;
    }

    const Manager = await prisma.manager.findUnique({
      where: { cognitoId },
    });

    if (Manager) {
      res.json(Manager)
    } else {
      res.status(404).json({ message: "Manager not found" })
    }
  } catch (error: any) {
    res.status(500).json({
      message: `Error retrieving Manager: ${error.message}`
    })
  }
}

export const createManager = async (req: Request, res: Response): Promise<void> => {
  try {
    const { cognitoId, name, email, phoneNumber } = req.body;

    const Manager = await prisma.manager.create({
      data: {
        cognitoId,
        name,
        email,
        phoneNumber
      }
    });

    res.status(201).json(Manager);
  } catch (error: any) {
    res
      .status(500)
      .json({ message: `Error creating Manager: ${error.message}` })
  }
}

export const updateManager = async (req: Request, res: Response): Promise<void> => {
  try {
    const { cognitoId } = req.params;
    const { name, email, phoneNumber } = req.body;

    const updateManager = await prisma.manager.update({
      where: {
        cognitoId: cognitoId as string
      },
      data: {
        name,
        email,
        phoneNumber
      }
    });

    res.json(updateManager);
  } catch (error: any) {
    res
      .status(500)
      .json({ message: `Error updating Manager: ${error.message}` })
  }
}