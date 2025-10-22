import { Request, Response } from 'express';
import { prisma } from '../lib/database';

export class EmployeeController {
    /**
     * GET /employees/:id
     * Fetch an employee by id
     */
    static async show(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            const employee = await prisma.employee.findUnique({
                where: { id },
                select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                    date_of_birth: true
                }
            });

            if (!employee) {
                return res.status(404).json({ message: 'Employee not found.' });
            }

            res.json(employee);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    /**
     * PATCH /employees/:id
     * Update employee details
     */
    static async update(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            const { firstName, lastName } = req.body;

            // Validate that if provided, firstName and lastName are not empty
            if (firstName !== undefined && (!firstName || firstName.trim() === '')) {
                return res.status(400).json({ message: 'firstName can not be blank.' });
            }
            if (lastName !== undefined && (!lastName || lastName.trim() === '')) {
                return res.status(400).json({ message: 'lastName can not be blank.' });
            }

            // Check if employee exists
            const existingEmployee = await prisma.employee.findUnique({
                where: { id }
            });

            if (!existingEmployee) {
                return res.status(404).json({ message: 'Employee not found.' });
            }

            // Update employee
            const updateData: any = {};
            if (firstName !== undefined) updateData.firstName = firstName;
            if (lastName !== undefined) updateData.lastName = lastName;

            await prisma.employee.update({
                where: { id },
                data: updateData
            });

            res.status(204).send();
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }
}