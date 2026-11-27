const { supabase } = require('./supabase');
const express = require('express')
const path = require('path')

const app = express();

//middleware h neeche baale dono
app.use(express.urlencoded({ extended: true })) //imp line 
app.use(express.json())
app.use(express.static('public'))


app.get('/', async (req, res) => {
    res.sendFile('index.html')
    const response = await supabase.from('movies').select('*').order('id', { ascending: false })
    const containers = response.data;
    const error = response.error;

})





app.post('/data/feedback', async (req, res) => {
    try {
        const { feedback } = req.body;
        console.log(feedback)
        const { data, error } = await supabase
            .from('feedback')
            .insert({
                feedback: feedback

            })
            .select()
            .single()

        if (error) {
            return res.status(400).json({
                message: 'Failed to insert feedback in database',
                error: error.message

            })


        }
        else {
            return res.status(200).json({
                message: 'feedback added successfully',
                data: data
            })
        }

    } catch (error) {
        console.log("FEEDBACK ERROR:", error);

        res.status(500).json({
            message: 'internal server error',
            error: error.message
        });
    }


})


app.listen(3004, () => {
    console.log("your server is running at port 3004")

})



















app.post('/api/data', async (req, res) => {

    try {

        // Get data from frontend
        const { name } = req.body;
        console.log(name)

        // Insert into Supabase
        const { data, error } = await supabase
            .from('movies')
            .insert({
                name: name
            })
            .select();

        // Handle error
        if (error) {
            return res.status(400).json({
                message: 'Failed to insert movie',
                error: error.message
            });
        }

        // Send response
        res.status(201).json({
            message: 'Movie added successfully',
            data: data
        });

    } catch (error) {

        res.status(500).json({
            message: 'Internal server error'
        });

    }

});
