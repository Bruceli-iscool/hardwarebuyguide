import index from index.html
export default {
  async fetch(request, env, ctx) {
    console.info({ message: 'Request Recieved on HardwareBuyGuide' }); 
    		return new Response(index, {
			headers: {
				"content-type": "text/html",
			},
		});
  }
};