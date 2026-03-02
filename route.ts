import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import prisma from '@/lib/prisma'

export const POST = auth(async (req) => {
    try {
        console.log("----- GENERATE API INVOKED -----")
        console.log("SESSION:", req.auth)
        if (!req.auth?.user) {
            console.log("Rejecting with 401: No session user found.")
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const rawBody = await req.json()
        console.log("BODY:", rawBody)
        const { ingredients, time, goal, skillLevel } = rawBody

        // Mock AI delay
        await new Promise(resolve => setTimeout(resolve, 2500))

        const ingredientList = ingredients.split(',').map((i: string) => i.trim()).filter(Boolean);
        const mainIngredient = ingredientList[0] || 'Main Ingredient';
        const otherIngredients = ingredientList.slice(1);

        let dynamicSteps = [
            `Wash and prep your ${mainIngredient} along with the other ingredients.`
        ];

        if (otherIngredients.length > 0) {
            dynamicSteps.push(`Chop the ${otherIngredients.join(', ')} into bite-sized pieces.`);
        }

        if (goal === 'High Protein') {
            dynamicSteps.push(`Sear the ${mainIngredient} in a pan over medium-high heat until golden brown to lock in the protein.`);
            if (otherIngredients.length > 0) {
                dynamicSteps.push(`Add the ${otherIngredients.join(' and ')} to the pan and sauté until tender.`);
            }
        } else if (goal === 'Low Carb' || goal === 'Keto') {
            dynamicSteps.push(`Heat olive oil or butter in a skillet. Add the ${mainIngredient} and cook thoroughly.`);
            if (otherIngredients.length > 0) {
                dynamicSteps.push(`Toss in the ${otherIngredients.join(', ')} and cook until softened, keeping carbs low.`);
            }
        } else {
            dynamicSteps.push(`Cook the ${mainIngredient} thoroughly in a pre-heated pan or oven.`);
            if (otherIngredients.length > 0) {
                dynamicSteps.push(`Combine the cooked ${mainIngredient} with the ${otherIngredients.join(', ')} and simmer for 5-10 minutes.`);
            }
        }

        dynamicSteps.push(`Taste and season with salt, pepper, and your favorite spices.`);
        dynamicSteps.push(`Plate beautifully and enjoy your ${skillLevel} level meal!`);

        // Mock generated recipe based on ingredients
        const aiRecipe = {
            title: `AI Special: ${mainIngredient} Masterpiece`,
            description: `A perfectly balanced meal focused on ${goal || 'health'}, crafted specifically for a ${skillLevel || 'home'} cook within ${time || 30} minutes.`,
            prepTime: Math.floor(parseInt(time) * 0.3) || 10,
            cookTime: Math.floor(parseInt(time) * 0.7) || 20,
            servings: 2,
            ingredients: JSON.stringify(ingredientList.map((i: string) => i + " - tailored amount")),
            steps: JSON.stringify(dynamicSteps),
            calories: Math.floor(Math.random() * (800 - 300 + 1) + 300),
            protein: Math.floor(Math.random() * (60 - 15 + 1) + 15),
            carbs: Math.floor(Math.random() * (80 - 20 + 1) + 20),
            fat: Math.floor(Math.random() * (40 - 10 + 1) + 10),
            userId: req.auth.user.id
        }

        // Save to database
        const savedRecipe = await prisma.recipe.create({
            data: aiRecipe
        })

        return NextResponse.json(savedRecipe)

    } catch (error: any) {
        console.error("GENERATE ERROR:", error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
})
